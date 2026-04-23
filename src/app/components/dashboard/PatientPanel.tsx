import { useState, useEffect } from 'react';
import axios from 'axios';
import { 
  Calendar, User, Clipboard, 
  Loader2, Eye, Download, FileSpreadsheet,
  PlusCircle
} from 'lucide-react';
import { motion } from 'motion/react';
import { toast } from 'sonner';
import { 
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter 
} from '../ui/dialog';
import { Button } from '../ui/button';
import { API_URL } from '../../contexts/AuthContext';

interface Appointment {
  id: number;
  patient_name: string;
  doctor_id: number;
  appointment_date: string;
  appointment_time: string;
  message: string;
  status: string;
  created_at: string;
}

interface Prescription {
  id: number;
  prescription_text: string;
  created_at: string;
}

export function PatientPanel({ token }: { token: string }) {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  
  const [viewingPrescription, setViewingPrescription] = useState<{appt: Appointment, rx: Prescription} | null>(null);

  const fetchData = async () => {
    try {
      const response = await axios.get(`${API_URL}/appointments/`, { headers: { Authorization: `Bearer ${token}` } });
      setAppointments(response.data);
    } catch (err) {
      console.error("Failed to fetch data", err);
      toast.error("Could not load your history");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [token]);

  const handleViewPrescription = async (appt: Appointment) => {
    try {
      const response = await axios.get(`${API_URL}/appointments/${appt.id}/prescription`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setViewingPrescription({ appt, rx: response.data });
    } catch (err) {
      toast.error("Doctor hasn't added a prescription yet.");
    }
  };

  const handleDownloadReport = async (format: 'csv' | 'pdf') => {
    try {
      const response = await axios.get(`${API_URL}/appointments/reports/${format}`, {
        headers: { Authorization: `Bearer ${token}` },
        responseType: 'blob'
      });
      
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `medical_report.${format}`);
      document.body.appendChild(link);
      link.click();
      link.remove();
      toast.success(`${format.toUpperCase()} Report downloaded successfully`);
    } catch (err) {
      console.error(`Failed to download ${format}`, err);
      toast.error(`Could not generate ${format} report`);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Confirmed': return 'text-green-600 bg-green-50';
      case 'Canceled': return 'text-red-600 bg-red-50';
      default: return 'text-amber-600 bg-amber-50';
    }
  };

  if (isLoading) return <div className="flex justify-center p-12"><Loader2 className="animate-spin" /></div>;

  return (
    <div className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <h2 className="text-2xl font-bold flex items-center gap-3">
            <Clipboard className="w-6 h-6 text-blue-600" />
            My Dashboard
          </h2>
          <div className="flex gap-2">
            <Button 
                variant="outline" 
                size="sm"
                onClick={() => handleDownloadReport('csv')}
                className="rounded-xl flex gap-2 border-green-200 text-green-600 hover:bg-green-50"
            >
                <FileSpreadsheet className="w-4 h-4" />
                History Excel
            </Button>
            <Button 
                variant="outline"
                size="sm"
                onClick={() => handleDownloadReport('pdf')}
                className="rounded-xl flex gap-2 border-red-200 text-red-600 hover:bg-red-50"
            >
                <Download className="w-4 h-4" />
                History PDF
            </Button>
          </div>
        </div>

      {/* Consultations Section */}
      <div className="flex items-center gap-2 mb-4">
        <Calendar className="w-5 h-5 text-blue-600" />
        <h3 className="text-lg font-bold">Appointment History</h3>
      </div>

      {appointments.length === 0 ? (
        <div className="bg-white dark:bg-gray-900 rounded-3xl p-12 text-center border border-gray-100 dark:border-gray-800 shadow-sm">
          <Calendar className="w-12 h-12 text-gray-200 mx-auto mb-4" />
          <h3 className="text-xl font-semibold">No consultations yet</h3>
          <p className="text-gray-500 mt-2">Book your first doctor visit from the home page.</p>
          <a href="/#appointments" className="mt-6 inline-block bg-blue-600 text-white px-6 py-3 rounded-xl font-medium shadow-lg shadow-blue-500/20">Book Now</a>
        </div>
      ) : (
        <div className="grid gap-3">
          {appointments.map((appt, idx) => (
            <motion.div
              key={appt.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              className="bg-white dark:bg-gray-900 rounded-2xl p-5 border border-gray-100 dark:border-gray-800 shadow-sm"
            >
              <div className="flex flex-col md:flex-row justify-between gap-4">
                <div className="flex-grow grid grid-cols-1 md:grid-cols-2 gap-4">
                   <div className="flex items-start gap-3">
                      <div className="p-2 bg-blue-50 dark:bg-blue-900/20 rounded-lg text-blue-600">
                        <Calendar className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="text-xs text-gray-400 font-bold uppercase tracking-widest">Schedule</p>
                        <p className="font-semibold text-sm">{appt.appointment_date} at {appt.appointment_time}</p>
                      </div>
                   </div>
                   <div className="flex items-start gap-3">
                      <div className="p-2 bg-purple-50 dark:bg-purple-900/20 rounded-lg text-purple-600">
                        <User className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="text-xs text-gray-400 font-bold uppercase tracking-widest">Description</p>
                        <p className="text-sm font-semibold truncate max-w-[200px]">{appt.message || 'Consultation'}</p>
                      </div>
                   </div>
                </div>

                <div className="flex items-center gap-4 shrink-0">
                  <div className={`px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest ${getStatusColor(appt.status)}`}>
                    {appt.status}
                  </div>
                  <Button 
                    variant="outline"
                    onClick={() => handleViewPrescription(appt)}
                    className="rounded-xl flex gap-2 border-blue-100 text-blue-600 hover:bg-blue-50 h-9"
                    disabled={appt.status === 'Canceled'}
                  >
                    <Eye className="w-4 h-4" /> Prescription
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* Modal: Prescription */}
      <Dialog open={!!viewingPrescription} onOpenChange={(open) => !open && setViewingPrescription(null)}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <PlusCircle className="w-5 h-5 text-blue-600" /> Medical Prescription
            </DialogTitle>
            <DialogDescription>Patient: {viewingPrescription?.appt.patient_name} | Date: {viewingPrescription?.appt.appointment_date}</DialogDescription>
          </DialogHeader>
          <div className="py-6">
            <div className="bg-gray-50 dark:bg-gray-800/50 p-6 rounded-2xl border border-dashed border-gray-200 dark:border-gray-700 min-h-[150px]">
              <p className="whitespace-pre-wrap text-sm text-gray-700 dark:text-gray-300 italic">
                {viewingPrescription?.rx.prescription_text}
              </p>
            </div>
          </div>
          <DialogFooter>
             <Button className="w-full bg-blue-600 text-white rounded-xl" onClick={() => setViewingPrescription(null)}>Close</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

    </div>
  );
}
