import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { UserPlus, Mail, Lock, User, FileText, AlertCircle, Loader2, CheckCircle, Film } from 'lucide-react';
import { useAuth } from "../../hooks/useAuth";
import { register as registerApi } from '../../services/authService';

const registerSchema = z.object({
  username: z
    .string()
    .min(3, 'Username must be at least 3 characters')
    .max(50, 'Username must not exceed 50 characters')
    .regex(/^[a-zA-Z0-9_]+$/, 'Username can only contain letters, numbers, and underscores'),
  email: z.string().email('Please enter a valid email address'),
  password: z
    .string()
    .min(8, 'Password must be at least 8 characters')
    .regex(/[A-Z]/, 'Password must contain at least one uppercase letter')
    .regex(/[a-z]/, 'Password must contain at least one lowercase letter')
    .regex(/[0-9]/, 'Password must contain at least one number'),
  full_name: z.string().max(100, 'Full name must not exceed 100 characters').optional().or(z.literal('')),
});

const Register = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [apiError, setApiError] = useState('');

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
  } = useForm({
    resolver: zodResolver(registerSchema),
  });

  const password = watch('password', '');

  const getPasswordStrength = () => {
    if (!password) return { strength: 0, label: '', color: '' };
    
    let strength = 0;
    if (password.length >= 8) strength++;
    if (password.length >= 12) strength++;
    if (/[A-Z]/.test(password)) strength++;
    if (/[a-z]/.test(password)) strength++;
    if (/[0-9]/.test(password)) strength++;
    if (/[^A-Za-z0-9]/.test(password)) strength++;

    if (strength <= 2) return { strength, label: 'Weak', color: 'bg-primary-500' };
    if (strength <= 4) return { strength, label: 'Medium', color: 'bg-gold-500' };
    return { strength, label: 'Strong', color: 'bg-green-500' };
  };

  const passwordStrength = getPasswordStrength();

  const onSubmit = async (data) => {
    setIsLoading(true);
    setApiError('');

    const userData = {
      ...data,
      full_name: data.full_name || undefined,
    };

    const result = await registerApi(userData);

    if (result.success) {
      // Pass tokens and user data to login function
      await login(result.data.access_token, result.data.refresh_token, result.data.user);
      navigate('/');
    } else {
      setApiError(result.error);
    }

    setIsLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-dark-500 px-4 py-12 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-1/2 -right-1/2 w-full h-full bg-gold-500/5 rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute -bottom-1/2 -left-1/2 w-full h-full bg-primary-500/5 rounded-full blur-3xl animate-pulse-slow" />
      </div>

      <div className="max-w-md w-full space-y-8 relative z-10">
        {/* Logo & Header */}
        <div className="text-center animate-fade-in">
          <div className="flex justify-center mb-6">
            <div className="bg-gradient-gold p-4 rounded-2xl shadow-glow-gold">
              <Film className="w-10 h-10 text-white" />
            </div>
          </div>
          <h2 className="text-4xl font-extrabold text-white mb-2">
            Join CineReview
          </h2>
          <p className="text-gray-400">
            Create your account and start reviewing
          </p>
        </div>

        {/* Register Form */}
        <div className="glass rounded-3xl p-8 shadow-glass-lg animate-scale-in">
          {apiError && (
            <div className="mb-6 bg-primary-500/10 border border-primary-500/50 rounded-xl p-4">
              <div className="flex items-start">
                <AlertCircle className="h-5 w-5 text-primary-400 mt-0.5 flex-shrink-0" />
                <p className="ml-3 text-sm text-primary-300">{apiError}</p>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            {/* Username Field */}
            <div>
              <label htmlFor="username" className="block text-sm font-medium text-gray-300 mb-2">
                Username
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <User className="h-5 w-5 text-gray-500" />
                </div>
                <input
                  {...register('username')}
                  id="username"
                  type="text"
                  autoComplete="username"
                  className={`input-dark pl-12 w-full ${
                    errors.username ? 'border-primary-500 focus:ring-primary-500' : ''
                  }`}
                  placeholder="johndoe"
                />
              </div>
              {errors.username && (
                <p className="mt-2 text-sm text-primary-400">{errors.username.message}</p>
              )}
            </div>

            {/* Email Field */}
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
                Email address
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Mail className="h-5 w-5 text-gray-500" />
                </div>
                <input
                  {...register('email')}
                  id="email"
                  type="email"
                  autoComplete="email"
                  className={`input-dark pl-12 w-full ${
                    errors.email ? 'border-primary-500 focus:ring-primary-500' : ''
                  }`}
                  placeholder="you@example.com"
                />
              </div>
              {errors.email && (
                <p className="mt-2 text-sm text-primary-400">{errors.email.message}</p>
              )}
            </div>

            {/* Password Field */}
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-300 mb-2">
                Password
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Lock className="h-5 w-5 text-gray-500" />
                </div>
                <input
                  {...register('password')}
                  id="password"
                  type="password"
                  autoComplete="new-password"
                  className={`input-dark pl-12 w-full ${
                    errors.password ? 'border-primary-500 focus:ring-primary-500' : ''
                  }`}
                  placeholder="Min. 8 characters"
                />
              </div>
              
              {/* Password Strength Indicator */}
              {password && (
                <div className="mt-3">
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-xs text-gray-400">Password strength:</span>
                    <span className={`text-xs font-medium ${
                      passwordStrength.label === 'Weak' ? 'text-primary-400' :
                      passwordStrength.label === 'Medium' ? 'text-gold-400' :
                      'text-green-400'
                    }`}>
                      {passwordStrength.label}
                    </span>
                  </div>
                  <div className="w-full bg-dark-400 rounded-full h-2">
                    <div
                      className={`h-2 rounded-full transition-all ${passwordStrength.color}`}
                      style={{ width: `${(passwordStrength.strength / 6) * 100}%` }}
                    ></div>
                  </div>
                </div>
              )}
              
              {errors.password && (
                <p className="mt-2 text-sm text-primary-400">{errors.password.message}</p>
              )}
            </div>

            {/* Full Name Field (Optional) */}
            <div>
              <label htmlFor="full_name" className="block text-sm font-medium text-gray-300 mb-2">
                Full Name <span className="text-gray-500">(optional)</span>
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <FileText className="h-5 w-5 text-gray-500" />
                </div>
                <input
                  {...register('full_name')}
                  id="full_name"
                  type="text"
                  autoComplete="name"
                  className={`input-dark pl-12 w-full ${
                    errors.full_name ? 'border-primary-500 focus:ring-primary-500' : ''
                  }`}
                  placeholder="John Doe"
                />
              </div>
              {errors.full_name && (
                <p className="mt-2 text-sm text-primary-400">{errors.full_name.message}</p>
              )}
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="btn-primary w-full py-3.5 text-base font-semibold mt-6"
            >
              {isLoading ? (
                <>
                  <Loader2 className="animate-spin -ml-1 mr-3 h-5 w-5 inline" />
                  Creating account...
                </>
              ) : (
                <>
                  <UserPlus className="-ml-1 mr-3 h-5 w-5 inline" />
                  Create Account
                </>
              )}
            </button>
          </form>

          {/* Divider */}
          <div className="mt-6 relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-700" />
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-4 bg-gray-850 text-gray-400">Already have an account?</span>
            </div>
          </div>

          {/* Login Link */}
          <div className="mt-6 text-center">
            <Link
              to="/login"
              className="text-primary-400 hover:text-primary-300 font-medium transition-colors"
            >
              Sign in instead →
            </Link>
          </div>
        </div>

        {/* Password Requirements */}
        <div className="glass rounded-2xl p-4 animate-fade-in">
          <p className="text-xs font-medium text-gray-300 mb-3">Password requirements:</p>
          <div className="grid grid-cols-2 gap-2">
            <div className="flex items-center text-xs">
              <CheckCircle className={`h-3.5 w-3.5 mr-1.5 ${password.length >= 8 ? 'text-green-400' : 'text-gray-600'}`} />
              <span className="text-gray-400">8+ characters</span>
            </div>
            <div className="flex items-center text-xs">
              <CheckCircle className={`h-3.5 w-3.5 mr-1.5 ${/[A-Z]/.test(password) ? 'text-green-400' : 'text-gray-600'}`} />
              <span className="text-gray-400">Uppercase</span>
            </div>
            <div className="flex items-center text-xs">
              <CheckCircle className={`h-3.5 w-3.5 mr-1.5 ${/[a-z]/.test(password) ? 'text-green-400' : 'text-gray-600'}`} />
              <span className="text-gray-400">Lowercase</span>
            </div>
            <div className="flex items-center text-xs">
              <CheckCircle className={`h-3.5 w-3.5 mr-1.5 ${/[0-9]/.test(password) ? 'text-green-400' : 'text-gray-600'}`} />
              <span className="text-gray-400">Number</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
