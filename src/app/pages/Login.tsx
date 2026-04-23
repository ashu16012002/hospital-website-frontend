import { useState, useEffect } from 'react';
import { useNavigate, Link, useSearchParams } from 'react-router';
import { useAuth } from '../contexts/AuthContext';
import axios from 'axios';
import { 
  Mail, Lock, AlertCircle, ArrowRight, 
  UserCircle, Building2, UserPlus, ShieldCheck 
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { toast } from 'sonner';
import { API_URL } from '../contexts/AuthContext';

export function Login() {
  const [searchParams] = useSearchParams();
  const [role, setRole] = useState<'patient' | 'staff'>(
    searchParams.get('role') === 'admin' || searchParams.get('role') === 'doctor' ? 'staff' : 'patient'
  );
  
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const urlRole = searchParams.get('role');
    if (urlRole === 'admin' || urlRole === 'doctor') {
      setRole('staff');
    } else if (urlRole === 'patient') {
      setRole('patient');
    }
  }, [searchParams]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      const formData = new FormData();
      formData.append('username', email);
      formData.append('password', password);

      const response = await axios.post(`${API_URL}/auth/login`, formData);
      
      await login(response.data.access_token);
      toast.success('Login successful!');
      navigate('/dashboard');
    } catch (err: any) {
      setError(err.response?.data?.detail || 'Failed to login. Please check your credentials.');
      toast.error('Login failed');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen pt-28 pb-12 flex items-center justify-center bg-gray-50 dark:bg-gray-950 px-4">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-md w-full"
      >
        {/* Role Selector Tabs */}
        <div className="flex bg-white dark:bg-gray-900 p-1.5 rounded-2xl mb-6 shadow-sm border border-gray-100 dark:border-gray-800">
          <button
            onClick={() => setRole('patient')}
            className={`flex-1 flex items-center justify-center space-x-2 py-2.5 rounded-xl text-sm font-bold transition-all ${
              role === 'patient' 
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/20' 
                : 'text-gray-500 hover:bg-gray-50 dark:hover:bg-gray-800'
            }`}
          >
            <UserCircle className="w-4 h-4" />
            <span>Patient Portal</span>
          </button>
          <button
            onClick={() => setRole('staff')}
            className={`flex-1 flex items-center justify-center space-x-2 py-2.5 rounded-xl text-sm font-bold transition-all ${
              role === 'staff' 
                ? 'bg-gray-900 dark:bg-blue-600 text-white shadow-lg shadow-blue-500/20' 
                : 'text-gray-500 hover:bg-gray-50 dark:hover:bg-gray-800'
            }`}
          >
            <Building2 className="w-4 h-4" />
            <span>Staff / Admin</span>
          </button>
        </div>

        <div className="bg-white dark:bg-gray-900 rounded-3xl shadow-2xl overflow-hidden border border-gray-100 dark:border-gray-800">
          <div className="p-8">
            <div className="flex justify-center mb-6">
              <AnimatePresence mode="wait">
                <motion.div 
                  key={role}
                  initial={{ opacity: 0, rotate: -20, scale: 0.5 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: 20, scale: 0.5 }}
                  className={`w-16 h-16 rounded-2xl flex items-center justify-center shadow-lg ${
                    role === 'patient' ? 'bg-blue-600' : 'bg-gray-900 dark:bg-blue-600'
                  }`}
                >
                  {role === 'patient' ? (
                    <UserCircle className="w-8 h-8 text-white" />
                  ) : (
                    <ShieldCheck className="w-8 h-8 text-white" />
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
            
            <h2 className="text-2xl font-black text-center text-gray-900 dark:text-white mb-2 uppercase tracking-tight">
              {role === 'patient' ? 'Patient Login' : 'Internal Staff Login'}
            </h2>
            <p className="text-center text-gray-500 dark:text-gray-400 mb-8 text-sm px-4">
              {role === 'patient' 
                ? 'Manage your health, bookings and digital prescriptions.' 
                : 'Portal for medical specialists and hospital administration.'}
            </p>

            {error && (
              <motion.div 
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-6 p-4 bg-red-50 dark:bg-red-900/20 border border-red-100 dark:border-red-900/30 rounded-2xl flex items-start space-x-3 text-red-600 dark:text-red-400 text-xs font-medium"
              >
                <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                <span>{error}</span>
              </motion.div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-widest ml-1">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-12 pr-4 py-3.5 bg-gray-50 dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-2xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all dark:text-white"
                    placeholder="Enter email"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="flex justify-between items-center ml-1">
                  <label className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-widest">
                    Password
                  </label>
                </div>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-12 pr-4 py-3.5 bg-gray-50 dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-2xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all dark:text-white"
                    placeholder="••••••••"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className={`w-full py-4 mt-2 disabled:opacity-50 text-white font-bold rounded-2xl shadow-xl flex items-center justify-center space-x-2 transition-all transform active:scale-95 ${
                    role === 'patient' ? 'bg-blue-600 hover:bg-blue-700 shadow-blue-500/20' : 'bg-gray-900 dark:bg-blue-600 hover:bg-black dark:hover:bg-blue-700 shadow-gray-500/20'
                }`}
              >
                {isLoading ? (
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <>
                    <span>{role === 'patient' ? 'Sign In as Patient' : 'Sign In as Staff'}</span>
                    <ArrowRight className="w-5 h-5" />
                  </>
                )}
              </button>
            </form>
          </div>
          
          <div className="px-8 py-6 bg-gray-50 dark:bg-gray-800/50 border-t border-gray-100 dark:border-gray-800 text-center">
            {role === 'patient' ? (
                <p className="text-sm text-gray-500 dark:text-gray-400">
                    New to Shanti Hospital?{' '}
                    <Link to="/signup" className="text-blue-600 dark:text-blue-400 font-bold hover:underline inline-flex items-center gap-1">
                        Create Patient Account <UserPlus className="w-3.5 h-3.5" />
                    </Link>
                </p>
            ) : (
                <p className="text-xs text-gray-500 dark:text-gray-400 px-4 italic">
                    Staff accounts are managed by administration. Please contact HR if you don't have access.
                </p>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
