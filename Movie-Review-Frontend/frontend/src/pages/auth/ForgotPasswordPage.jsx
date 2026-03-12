
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Mail, ArrowLeft, CheckCircle, AlertCircle, Loader2, Film } from 'lucide-react';
import { forgotPassword } from '../../services/authService';

const forgotPasswordSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
});

/**
 * Forgot Password Page
 * Allows users to request a password reset link
 */
const ForgotPasswordPage = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [apiError, setApiError] = useState('');

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(forgotPasswordSchema),
  });

  const onSubmit = async (data) => {
    setIsLoading(true);
    setApiError('');
    setIsSuccess(false);

    const result = await forgotPassword(data.email);

    if (result.success) {
      setIsSuccess(true);
    } else {
      setApiError(result.error || 'Something went wrong. Please try again.');
    }

    setIsLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-dark-500 px-4 py-12 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-1/2 -left-1/2 w-full h-full bg-primary-500/5 rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute -bottom-1/2 -right-1/2 w-full h-full bg-gold-500/5 rounded-full blur-3xl animate-pulse-slow" />
      </div>

      <div className="max-w-md w-full space-y-8 relative z-10">
        {/* Logo & Header */}
        <div className="text-center animate-fade-in">
          <div className="flex justify-center mb-6">
            <div className="bg-gradient-orange p-4 rounded-2xl shadow-glow">
              <Film className="w-10 h-10 text-white" />
            </div>
          </div>
          <h2 className="text-4xl font-extrabold text-white mb-2">
            Forgot Password?
          </h2>
          <p className="text-gray-400">
            No worries! Enter your email and we&apos;ll send you a reset link.
          </p>
        </div>

        {/* Form Card */}
        <div className="glass rounded-3xl p-8 shadow-glass-lg animate-scale-in">
          {isSuccess ? (
            // Success Message
            <div className="text-center space-y-4">
              <div className="flex justify-center">
                <div className="bg-green-500/20 p-4 rounded-full">
                  <CheckCircle className="h-12 w-12 text-green-400" />
                </div>
              </div>
              <h3 className="text-xl font-semibold text-white">
                Check Your Email!
              </h3>
              <p className="text-gray-400">
                If an account exists with this email, a password reset link has been sent.
                Please check your inbox and spam folder.
              </p>
              <div className="pt-4">
                <Link
                  to="/login"
                  className="btn-primary w-full py-3 text-base font-semibold inline-flex items-center justify-center"
                >
                  <ArrowLeft className="-ml-1 mr-2 h-5 w-5" />
                  Back to Login
                </Link>
              </div>
            </div>
          ) : (
            // Reset Form
            <>
              {apiError && (
                <div className="mb-6 bg-primary-500/10 border border-primary-500/50 rounded-xl p-4">
                  <div className="flex items-start">
                    <AlertCircle className="h-5 w-5 text-primary-400 mt-0.5 flex-shrink-0" />
                    <p className="ml-3 text-sm text-primary-300">{apiError}</p>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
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

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isLoading}
                  className="btn-primary w-full py-3.5 text-base font-semibold"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="animate-spin -ml-1 mr-3 h-5 w-5 inline" />
                      Sending Reset Link...
                    </>
                  ) : (
                    <>
                      <Mail className="-ml-1 mr-3 h-5 w-5 inline" />
                      Send Reset Link
                    </>
                  )}
                </button>
              </form>

              {/* Back to Login Link */}
              <div className="mt-6 text-center">
                <Link
                  to="/login"
                  className="text-gray-400 hover:text-primary-300 font-medium transition-colors inline-flex items-center"
                >
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Back to Login
                </Link>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default ForgotPasswordPage;
