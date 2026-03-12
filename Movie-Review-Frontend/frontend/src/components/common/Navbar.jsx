import { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from "../../hooks/useAuth";
import { Film, Search, Bell, User, LogOut, Shield, Menu, X, UserCircle } from 'lucide-react';

const Navbar = () => {
  const { user, isAuthenticated, isAdmin, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/login');
    setMobileMenuOpen(false);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/movies?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery('');
      setSearchOpen(false);
    }
  };

  const isActive = (path) => location.pathname === path;

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'bg-dark-500/95 backdrop-blur-lg shadow-glass' : 'bg-gradient-to-b from-dark-500/80 to-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 md:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 group">
            <div className="bg-gradient-orange p-2 rounded-lg shadow-glow group-hover:scale-110 transition-transform duration-300">
              <Film className="h-6 w-6 md:h-7 md:w-7 text-white" />
            </div>
            <span className="text-xl md:text-2xl font-bold bg-gradient-to-r from-primary-400 to-primary-600 bg-clip-text text-transparent">
              CineReview
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            <Link
              to="/"
              className={`text-sm font-medium transition-colors hover:text-primary-400 ${
                isActive('/') ? 'text-primary-500' : 'text-gray-300'
              }`}
            >
              Home
            </Link>
            {isAuthenticated() && (
              <>
                <Link
                  to="/movies"
                  className={`text-sm font-medium transition-colors hover:text-primary-400 ${
                    isActive('/movies') ? 'text-primary-500' : 'text-gray-300'
                  }`}
                >
                  Movies
                </Link>
                <Link
                  to="/genres"
                  className={`text-sm font-medium transition-colors hover:text-primary-400 ${
                    isActive('/genres') ? 'text-primary-500' : 'text-gray-300'
                  }`}
                >
                  Genres
                </Link>
                {isAdmin() && (
                  <Link
                    to="/admin"
                    className={`flex items-center text-sm font-medium transition-colors hover:text-primary-400 ${
                      isActive('/admin') ? 'text-primary-500' : 'text-gray-300'
                    }`}
                  >
                    <Shield className="h-4 w-4 mr-1" />
                    Admin
                  </Link>
                )}
              </>
            )}
          </div>

          {/* Right Side Actions */}
          <div className="flex items-center space-x-3 md:space-x-4">
            {isAuthenticated() && (
              <>
                {/* Search Button */}
                <button
                  onClick={() => setSearchOpen(!searchOpen)}
                  className="p-2 text-gray-300 hover:text-primary-400 transition-colors hidden md:block"
                >
                  <Search className="h-5 w-5" />
                </button>

                {/* Notifications */}
                <button className="p-2 text-gray-300 hover:text-primary-400 transition-colors relative hidden md:block">
                  <Bell className="h-5 w-5" />
                  <span className="absolute top-1 right-1 w-2 h-2 bg-primary-500 rounded-full"></span>
                </button>

                {/* User Menu */}
                <div className="hidden md:flex items-center space-x-3 glass rounded-full py-1 px-3">
                  {/* Profile Image or Default Icon */}
                  {user?.profile_image ? (
                    <img 
                      src={user.profile_image} 
                      alt={user.username}
                      className="w-8 h-8 rounded-full object-cover border-2 border-primary-500 shadow-md"
                      onError={(e) => {
                        // Fallback to default icon if image fails to load
                        e.target.style.display = 'none';
                        e.target.nextElementSibling.style.display = 'flex';
                      }}
                    />
                  ) : null}
                  
                  {/* Default Icon (shown when no image or image fails) */}
                  <div 
                    className="bg-gradient-orange rounded-full p-1.5"
                    style={{ display: user?.profile_image ? 'none' : 'flex' }}
                  >
                    <User className="h-4 w-4 text-white" />
                  </div>
                  
                  {/* Username */}
                  <div className="hidden lg:block">
                    <p className="text-sm font-medium text-gray-100">
                      {user?.username}
                    </p>
                  </div>
                  
                  {/* Profile Link */}
                  <Link
                    to="/profile"
                    className="p-1.5 text-gray-300 hover:text-primary-400 transition-colors"
                    title="View Profile"
                  >
                    <UserCircle className="h-4 w-4" />
                  </Link>
                  
                  {/* Logout Button */}
                  <button
                    onClick={handleLogout}
                    className="p-1.5 text-gray-300 hover:text-primary-400 transition-colors"
                    title="Logout"
                  >
                    <LogOut className="h-4 w-4" />
                  </button>
                </div>
              </>
            )}

            {!isAuthenticated() && (
              <div className="hidden md:flex items-center space-x-3">
                <Link
                  to="/login"
                  className="text-sm font-medium text-gray-300 hover:text-primary-400 transition-colors px-4 py-2"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="btn-primary text-sm px-5 py-2"
                >
                  Sign up
                </Link>
              </div>
            )}

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-gray-300 hover:text-primary-400 transition-colors"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden glass border-t border-gray-700/50 animate-fade-in">
          <div className="px-4 py-4 space-y-3">
            <Link
              to="/"
              onClick={() => setMobileMenuOpen(false)}
              className={`block px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                isActive('/') ? 'bg-primary-500/20 text-primary-400' : 'text-gray-300 hover:bg-gray-800'
              }`}
            >
              Home
            </Link>
            {isAuthenticated() ? (
              <>
                <Link
                  to="/movies"
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    isActive('/movies') ? 'bg-primary-500/20 text-primary-400' : 'text-gray-300 hover:bg-gray-800'
                  }`}
                >
                  Movies
                </Link>
                <Link
                  to="/profile"
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    isActive('/profile') ? 'bg-primary-500/20 text-primary-400' : 'text-gray-300 hover:bg-gray-800'
                  }`}
                >
                  {user?.profile_image ? (
                    <img 
                      src={user.profile_image} 
                      alt={user.username}
                      className="w-4 h-4 rounded-full object-cover mr-2 border border-primary-500"
                    />
                  ) : (
                    <UserCircle className="h-4 w-4 mr-2" />
                  )}
                  Profile
                </Link>
                {isAdmin() && (
                  <Link
                    to="/admin"
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex items-center px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                      isActive('/admin') ? 'bg-primary-500/20 text-primary-400' : 'text-gray-300 hover:bg-gray-800'
                    }`}
                  >
                    <Shield className="h-4 w-4 mr-2" />
                    Admin
                  </Link>
                )}
                <div className="border-t border-gray-700 pt-3 mt-3">
                  <div className="px-4 py-2 mb-2 flex items-center space-x-3">
                    {user?.profile_image ? (
                      <img 
                        src={user.profile_image} 
                        alt={user.username}
                        className="w-10 h-10 rounded-full object-cover border-2 border-primary-500"
                      />
                    ) : (
                      <div className="w-10 h-10 rounded-full bg-gradient-orange flex items-center justify-center">
                        <User className="h-5 w-5 text-white" />
                      </div>
                    )}
                    <div>
                      <p className="text-sm font-medium text-gray-100">{user?.username}</p>
                      <p className="text-xs text-gray-400">{user?.email}</p>
                    </div>
                  </div>
                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center px-4 py-2 rounded-lg text-sm font-medium text-gray-300 hover:bg-gray-800 transition-colors"
                  >
                    <LogOut className="h-4 w-4 mr-2" />
                    Logout
                  </button>
                </div>
              </>
            ) : (
              <div className="space-y-2">
                <Link
                  to="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-4 py-2 rounded-lg text-sm font-medium text-gray-300 hover:bg-gray-800 transition-colors"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-4 py-2 rounded-lg text-sm font-medium bg-gradient-orange text-white text-center"
                >
                  Sign up
                </Link>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Search Overlay */}
      {searchOpen && (
        <div className="absolute top-full left-0 right-0 glass border-t border-gray-700/50 p-4 animate-fade-in">
          <div className="max-w-2xl mx-auto">
            <form onSubmit={handleSearch} className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search movies by title, genre, or description..."
                className="w-full input-dark pl-12 pr-24"
                autoFocus
              />
              <button
                type="submit"
                className="absolute right-2 top-1/2 -translate-y-1/2 btn-primary text-sm px-4 py-2"
              >
                Search
              </button>
            </form>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
