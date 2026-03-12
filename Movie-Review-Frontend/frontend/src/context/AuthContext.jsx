import {
  createContext,
  useState,
  useContext,
  useEffect,
  useRef,
} from "react";
import axios from "axios";

// eslint-disable-next-line react-refresh/only-export-components
export const AuthContext = createContext(null);

// eslint-disable-next-line react-refresh/only-export-components
export const useAuthContext = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuthContext must be used within an AuthProvider");
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);
  const tokenRefreshTimer = useRef(null);
  const sessionExpiryTimer = useRef(null);

  // Setup session expiry timer for precise logout
  const setupSessionExpiryTimer = (refreshToken) => {
    if (!refreshToken) return;

    try {
      const payload = JSON.parse(atob(refreshToken.split('.')[1]));
      const expiresAt = payload.exp * 1000;
      const now = Date.now();
      const timeUntilExpiry = expiresAt - now;

      // Clear existing timer
      if (sessionExpiryTimer.current) {
        clearTimeout(sessionExpiryTimer.current);
      }

      if (timeUntilExpiry <= 0) {
        console.log('🚪 Session already expired');
        logout();
        return;
      }

      console.log(`⏰ Session will expire in ${Math.floor(timeUntilExpiry / 1000)}s (at ${new Date(expiresAt).toLocaleTimeString()})`);

      // Set timer to logout exactly when session expires
      sessionExpiryTimer.current = setTimeout(() => {
        console.log('🚪 Session expired - logging out at exact expiry time');
        logout();
      }, timeUntilExpiry);

    } catch (error) {
      console.error('❌ Failed to setup session expiry timer:', error);
    }
  };

  // Decode JWT and setup automatic token refresh
  const setupAutoRefresh = (accessToken) => {
    if (!accessToken) return;

    try {
      // Decode access token payload
      const payload = JSON.parse(atob(accessToken.split('.')[1]));
      const expiresAt = payload.exp * 1000; // Convert to milliseconds
      const issuedAt = payload.iat * 1000; // Convert to milliseconds
      const now = Date.now();
      
      // Check if refresh token is still valid
      const refreshToken = localStorage.getItem('refresh_token');
      if (!refreshToken) {
        console.log('❌ No refresh token available');
        return;
      }

      // Decode refresh token to check its expiration
      let refreshTokenExpiry;
      try {
        const refreshPayload = JSON.parse(atob(refreshToken.split('.')[1]));
        refreshTokenExpiry = refreshPayload.exp * 1000; // Convert to milliseconds
        
        // Check if refresh token is expired or will expire soon (within 10 seconds)
        if (refreshTokenExpiry - now <= 10000) {
          console.log('🚪 Refresh token expired or expiring soon - logging out');
          logout();
          return;
        }
        
        console.log(`🔑 Refresh token valid for: ${Math.floor((refreshTokenExpiry - now) / 1000)}s`);
      } catch (error) {
        console.error('❌ Failed to decode refresh token:', error);
        return;
      }
      
      // Calculate token lifetime and smart refresh buffer
      const tokenLifetime = expiresAt - issuedAt;
      
      // Refresh when 80% of token lifetime has passed
      // For 60s token: refresh after 48s (12s before expiry)
      // For 15min token: refresh after 12min (3min before expiry)
      const refreshPercentage = 0.8; // 80% of lifetime
      const refreshBuffer = tokenLifetime * (1 - refreshPercentage);
      const refreshTime = expiresAt - now - refreshBuffer;
      
      // Don't setup timer if token is already expired or expires too soon
      if (refreshTime <= 0) {
        console.log('⚠️ Access token already expired or expires too soon');
        return;
      }

      // Clear any existing timer
      if (tokenRefreshTimer.current) {
        clearTimeout(tokenRefreshTimer.current);
      }

      console.log(`⏰ Access token refresh scheduled in ${Math.floor(refreshTime / 1000)}s (${Math.floor(refreshBuffer / 1000)}s before expiry)`);

      // Set new timer to refresh token before expiration
      tokenRefreshTimer.current = setTimeout(async () => {
        // Re-check refresh token validity before making the call
        const currentRefreshToken = localStorage.getItem('refresh_token');
        
        if (!currentRefreshToken) {
          console.error('❌ No refresh token available');
          logout();
          return;
        }

        try {
          const refreshPayload = JSON.parse(atob(currentRefreshToken.split('.')[1]));
          const refreshExpiry = refreshPayload.exp * 1000;
          const now = Date.now();
          const timeLeft = (refreshExpiry - now) / 1000;
          
          console.log('🔍 Checking refresh token before auto-refresh:');
          console.log('  Current time:', new Date(now).toISOString());
          console.log('  Token expires:', new Date(refreshExpiry).toISOString());
          console.log('  Time left:', Math.floor(timeLeft), 'seconds');
          
          // Don't refresh if refresh token is expired
          if (refreshExpiry <= now) {
            console.log('🚪 Refresh token expired - logging out');
            logout();
            return;
          }
        } catch (error) {
          console.error('❌ Failed to validate refresh token:', error);
          logout();
          return;
        }

        console.log('🔄 Auto-refreshing access token...');

        try {
          const response = await axios.post(
            'http://localhost:8000/api/auth/refresh',
            {},
            {
              headers: {
                'Authorization': `Bearer ${currentRefreshToken}`
              }
            }
          );

          const { access_token, refresh_token } = response.data;

          // Update tokens in localStorage
          localStorage.setItem('access_token', access_token);
          
          // Only update refresh token if backend sends a new one
          // (some backends keep the same refresh token)
          if (refresh_token) {
            localStorage.setItem('refresh_token', refresh_token);
          }
          
          // Update state
          setToken(access_token);

          console.log('✅ Access token auto-refreshed successfully');

          // Setup next refresh cycle
          setupAutoRefresh(access_token);

        } catch (error) {
          console.error('❌ Auto-refresh failed:', error.response?.status, error.response?.data);
          console.error('Full error:', error);
          // If refresh fails, logout
          logout();
        }
      }, refreshTime);

    } catch (error) {
      console.error('❌ Failed to decode access token:', error);
    }
  };

  // Cleanup timers on unmount
  useEffect(() => {
    return () => {
      if (tokenRefreshTimer.current) {
        clearTimeout(tokenRefreshTimer.current);
      }
      if (sessionExpiryTimer.current) {
        clearTimeout(sessionExpiryTimer.current);
      }
    };
  }, []);

  // Initialize auth state from storage on mount
  useEffect(() => {
    const initAuth = async () => {
      console.log('🔄 Initializing auth state...');
      
      const accessToken = localStorage.getItem("access_token");
      const refreshToken = localStorage.getItem("refresh_token");

      console.log('📋 Tokens found:', {
        hasAccessToken: !!accessToken,
        hasRefreshToken: !!refreshToken
      });

      if (!accessToken && !refreshToken) {
        console.log('⚠️ No tokens found - user not logged in');
        setLoading(false);
        return;
      }

      // Check if refresh token is still valid
      if (refreshToken) {
        try {
          const refreshPayload = JSON.parse(atob(refreshToken.split('.')[1]));
          const refreshExpiry = refreshPayload.exp * 1000;
          
          // If refresh token is expired, logout
          if (refreshExpiry <= Date.now()) {
            console.log('🚪 Refresh token expired on page load - logging out');
            logout();
            setLoading(false);
            return;
          }
          
          console.log(`🔑 Refresh token valid for: ${Math.floor((refreshExpiry - Date.now()) / 1000)}s`);
        } catch (error) {
          console.error('❌ Failed to decode refresh token:', error);
          logout();
          setLoading(false);
          return;
        }
      }

      // Check if access token is expired
      let validAccessToken = accessToken;
      
      if (accessToken) {
        try {
          const accessPayload = JSON.parse(atob(accessToken.split('.')[1]));
          const accessExpiry = accessPayload.exp * 1000;
          
          // If access token is expired but refresh token is valid, refresh it
          if (accessExpiry <= Date.now()) {
            console.log('⚠️ Access token expired on page load - refreshing...');
            
            try {
              const response = await axios.post(
                'http://localhost:8000/api/auth/refresh',
                {},
                {
                  headers: {
                    'Authorization': `Bearer ${refreshToken}`
                  }
                }
              );
              
              const { access_token, refresh_token } = response.data;
              
              localStorage.setItem('access_token', access_token);
              if (refresh_token) {
                localStorage.setItem('refresh_token', refresh_token);
              }
              
              validAccessToken = access_token;
              setToken(access_token);
              
              console.log('✅ Access token refreshed on page load');
            } catch (refreshError) {
              console.error('❌ Failed to refresh token on page load:', refreshError);
              logout();
              setLoading(false);
              return;
            }
          }
        } catch (error) {
          console.error('❌ Failed to decode access token:', error);
        }
      }
      
      // Fetch user profile with valid access token
      if (validAccessToken) {
        try {
          const response = await fetch('http://localhost:8000/api/auth/profile', {
            headers: {
              'Authorization': `Bearer ${validAccessToken}`
            }
          });
          
          if (response.ok) {
            const userData = await response.json();
            setUser(userData);
            setToken(validAccessToken);
            console.log('✅ User profile fetched from API');
            
            // Setup automatic token refresh
            setupAutoRefresh(validAccessToken);
            
            // Setup session expiry timer for precise logout
            setupSessionExpiryTimer(refreshToken);
          } else {
            console.error('❌ Failed to fetch profile, status:', response.status);
            const errorData = await response.text();
            console.error('❌ Error response:', errorData);
            logout();
          }
        } catch (error) {
          console.error('❌ Failed to fetch user profile:', error);
          logout();
        }
      }

      setLoading(false);
    };

    initAuth();
  }, []);

  // Login function - now accepts user data from login/register response
  const login = async (accessToken, refreshToken, userData) => {
    setToken(accessToken);
    setUser(userData);
    
    // Store only tokens in localStorage (no user data for security)
    localStorage.setItem("access_token", accessToken);
    localStorage.setItem("refresh_token", refreshToken);
    
    // Setup automatic token refresh
    setupAutoRefresh(accessToken);
    
    // Setup session expiry timer for precise logout
    setupSessionExpiryTimer(refreshToken);
  };

  // Logout function
  const logout = () => {
    console.log('🚪 LOGOUT CALLED - Stack trace:');
    console.trace();
    
    // Clear refresh timer
    if (tokenRefreshTimer.current) {
      clearTimeout(tokenRefreshTimer.current);
      tokenRefreshTimer.current = null;
    }
    
    // Clear session expiry timer
    if (sessionExpiryTimer.current) {
      clearTimeout(sessionExpiryTimer.current);
      sessionExpiryTimer.current = null;
    }
    
    setUser(null);
    setToken(null);
    
    // Clear all storage (belt and suspenders approach)
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
    localStorage.clear();
    sessionStorage.clear();
    
    console.log('🚪 Logged out - Storage cleared');
  };

  // Check if user is authenticated
  const isAuthenticated = () => {
    return !!user && (!!localStorage.getItem("access_token") || !!localStorage.getItem("refresh_token"));
  };

  // Check if user is admin
  const isAdmin = () => {
    return isAuthenticated() && user?.is_admin === true;
  };

  // Update user function - allows components to update user data
  const updateUser = (userData) => {
    setUser(userData);
  };

  const value = {
    user,
    token,
    loading,
    login,
    logout,
    isAuthenticated,
    isAdmin,
    updateUser,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
