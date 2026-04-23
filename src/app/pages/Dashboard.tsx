import { useEffect, useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router';
import { 
  Loader2, User, Stethoscope, ShieldCheck
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { AdminPanel } from '../components/dashboard/AdminPanel';
import { DoctorPanel } from '../components/dashboard/DoctorPanel';
import { PatientPanel } from '../components/dashboard/PatientPanel';

export function Dashboard() {
  const { user, token, isLoading } = useAuth();
  const navigate = useNavigate();
  
  // Tab state for multi-role users
  const [activeTab, setActiveTab] = useState<'PATIENT' | 'STAFF'>('PATIENT');

  useEffect(() => {
    if (!isLoading && !token) {
      navigate('/login');
    }
  }, [isLoading, token, navigate]);

  // If user is Admin or Doctor, default to Staff view initially
  useEffect(() => {
    if (user && (user.role === 'ADMIN' || user.role === 'Admin' || user.has_doctor_profile)) {
      setActiveTab('STAFF');
    }
  }, [user]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-950">
        <Loader2 className="w-10 h-10 text-blue-600 animate-spin" />
      </div>
    );
  }

  if (!user) return null;

  const getDashboardConfig = () => {
    // If user is in PATIENT tab, always show Patient Portal
    if (activeTab === 'PATIENT') {
      return {
        title: 'Patient Portal',
        subtitle: 'Manage your medical journey and bookings.',
        icon: User,
        component: PatientPanel,
        theme: 'purple'
      };
    }

    // Role-based Staff panels
    switch (user.role) {
      case 'Admin':
      case 'ADMIN':
        return {
          title: 'Administrator Portal',
          subtitle: 'Hospital oversight and staff management.',
          icon: ShieldCheck,
          component: AdminPanel,
          theme: 'blue'
        };
      case 'Doctor':
      case 'DOCTOR':
      default:
        return {
          title: 'Medical Desk',
          subtitle: 'Patient consultations and care management.',
          icon: Stethoscope,
          component: DoctorPanel,
          theme: 'green'
        };
    }
  };

  const config = getDashboardConfig();
  const PanelComponent = config.component;
  const isMultiRole = user.has_patient_profile && (user.has_doctor_profile || user.role === 'ADMIN' || user.role === 'Admin');

  return (
    <div className="min-h-screen pt-24 pb-12 bg-gray-50 dark:bg-gray-950 px-4">
      <div className="max-w-7xl mx-auto">
        <header className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <AnimatePresence mode="wait">
              <motion.div 
                key={activeTab}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                className="flex items-center space-x-4 mb-2"
              >
                <div className={`p-3 bg-${config.theme}-600 rounded-2xl shadow-lg shadow-${config.theme}-500/20 transition-colors duration-500`}>
                  <config.icon className="w-6 h-6 text-white" />
                </div>
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                  {config.title}
                </h1>
              </motion.div>
            </AnimatePresence>
            <p className="text-gray-500 dark:text-gray-400 ml-16">
              Welcome back, <b>{user.full_name}</b>. {config.subtitle}
            </p>
          </div>
          
          <div className="flex flex-col items-end gap-3">
             {isMultiRole && (
               <div className="flex bg-white dark:bg-gray-900 p-1.5 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm">
                 <button 
                   onClick={() => setActiveTab('STAFF')}
                   className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${activeTab === 'STAFF' ? 'bg-blue-600 text-white shadow-md' : 'text-gray-500 hover:bg-gray-50 dark:hover:bg-gray-800'}`}
                 >
                   Staff View
                 </button>
                 <button 
                    onClick={() => setActiveTab('PATIENT')}
                    className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${activeTab === 'PATIENT' ? 'bg-purple-600 text-white shadow-md' : 'text-gray-500 hover:bg-gray-50 dark:hover:bg-gray-800'}`}
                 >
                   Patient View
                 </button>
               </div>
             )}
             <div className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm w-fit">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                <span className="text-xs font-bold text-gray-500 uppercase tracking-widest">{user.role} {isMultiRole ? '+ Patient' : ''} Account</span>
             </div>
          </div>
        </header>

        <motion.div
           key={activeTab}
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ delay: 0.1 }}
        >
          <PanelComponent token={token || ''} />
        </motion.div>
      </div>
    </div>
  );
}
