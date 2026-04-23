import { useState, useEffect } from 'react';
import axios from 'axios';
import { 
  Calendar, Clock, User, MessageSquare, ClipboardList, 
  Loader2,  PlusCircle, FileText, CheckCircle2, XCircle, Hospital, Activity
} from 'lucide-react';
import { motion } from 'motion/react';
import { toast } from 'sonner';
import { 
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter 
} from '../ui/dialog';
import { Button } from '../ui/button';
import { Textarea } from '../ui/textarea';
import { Label } from '../ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import { API_URL } from '../../contexts/AuthContext';

interface Appointment {
  id: number;
  patient_id: number;
  patient_name: string;
  patient_email: string;
  patient_phone?: string;
  appointment_date: string;
  appointment_time: string;
  message: string;
  status: string;
}

interface Bed { id: number; bed_number: string; }
interface Nurse { id: number; name: string; }

export function DoctorPanel({ token }: { token: string }) {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [availableBeds, setAvailableBeds] = useState<Bed[]>([]);
  const [freeNurses, setFreeNurses] = useState<Nurse[]>([]);
  const [totalBedsCount, setTotalBedsCount] = useState({ total: 100, available: 0 });
  const [isLoading, setIsLoading] = useState(true);
  
  const [selectedAppt, setSelectedAppt] = useState<Appointment | null>(null);
  const [prescriptionText, setPrescriptionText] = useState('');
  
  const [admitAppt, setAdmitAppt] = useState<Appointment | null>(null);
  const [selectedBed, setSelectedBed] = useState<string>("");
  const [selectedNurse, setSelectedNurse] = useState<string>("");

  const [isSubmitting, setIsSubmitting] = useState(false);

  const fetchInitialData = async () => {
    try {
      const apptsRes = await axios.get(`${API_URL}/appointments/doctor/me`, { 
        headers: { Authorization: `Bearer ${token}` } 
      });
      setAppointments(apptsRes.data);
    } catch (err) {
      console.error("Fetch doctor data failed", err);
    }

    try {
      const statsRes = await axios.get(`${API_URL}/dashboard/stats`, { 
        headers: { Authorization: `Bearer ${token}` } 
      });
      setTotalBedsCount({ total: statsRes.data.total_beds, available: statsRes.data.available_beds });
    } catch (err) {
      console.error("Fetch dashboard stats failed", err);
    } finally {
      setIsLoading(false);
    }
  };

  const fetchInventory = async () => {
    try {
      const [bedsRes, nursesRes] = await Promise.all([
        axios.get(`${API_URL}/inpatient/beds/available`, { headers: { Authorization: `Bearer ${token}` } }),
        axios.get(`${API_URL}/inpatient/nurses/free`, { headers: { Authorization: `Bearer ${token}` } })
      ]);
      setAvailableBeds(bedsRes.data);
      setFreeNurses(nursesRes.data);
    } catch (err) {
      toast.error("Failed to load available resources");
    }
  };

  useEffect(() => {
    fetchInitialData();
  }, [token]);

  const handleUpdateStatus = async (id: number, status: string) => {
    try {
      await axios.put(`${API_URL}/appointments/${id}/status`, { status }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      toast.success(`Appointment ${status}`);
      fetchInitialData();
    } catch (err) {
      toast.error(`Update failed`);
    }
  };

  const handleAddPrescription = async () => {
    if (!selectedAppt || !prescriptionText.trim()) return;
    setIsSubmitting(true);
    try {
      await axios.post(`${API_URL}/appointments/prescriptions`, {
        appointment_id: selectedAppt.id,
        prescription_text: prescriptionText
      }, { headers: { Authorization: `Bearer ${token}` } });
      toast.success("Prescription added!");
      setSelectedAppt(null);
      setPrescriptionText('');
    } catch (err) {
      toast.error("Failed to save prescription");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleAdmitPatient = async () => {
    if (!admitAppt || !selectedBed || !selectedNurse) return;
    setIsSubmitting(true);
    try {
      const userRes = await axios.get(`${API_URL}/auth/me`, { headers: { Authorization: `Bearer ${token}` } });
      const doctor_id = userRes.data.doctor_profile_id;
      
      if (!doctor_id) {
        toast.error("You do not have a doctor profile to admit patients.");
        setIsSubmitting(false);
        return;
      }

      await axios.post(`${API_URL}/inpatient/admit`, {
        patient_id: admitAppt.patient_id,
        doctor_id: doctor_id,
        bed_id: parseInt(selectedBed),
        nurse_id: parseInt(selectedNurse)
      }, { headers: { Authorization: `Bearer ${token}` } });
      
      toast.success("Patient Admitted to Ward!");
      setAdmitAppt(null);
      fetchInitialData();
    } catch (err) {
      toast.error("Admission failed. Resource may have been taken.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoading) return <div className="flex justify-center p-12"><Loader2 className="animate-spin" /></div>;

  return (
    <div className="space-y-6">
      <header className="flex items-center justify-between">
        <div className="flex items-center gap-6">
            <h2 className="text-2xl font-bold flex items-center gap-3">
                <ClipboardList className="w-6 h-6 text-blue-600" />
                Medical Dashboard
            </h2>
            <div className="flex items-center gap-2 bg-blue-50 dark:bg-blue-900/20 px-4 py-2 rounded-2xl border border-blue-100 dark:border-blue-800">
                <Hospital className="w-4 h-4 text-blue-600" />
                <span className="text-sm font-bold text-blue-700">
                    {totalBedsCount.available} / {totalBedsCount.total} Beds Available
                </span>
            </div>
        </div>
        <span className="text-xs font-bold text-gray-400 bg-gray-100 dark:bg-gray-800 px-3 py-1 rounded-full uppercase tracking-widest">
          {appointments.length} Consultations
        </span>
      </header>

      <div className="flex items-center gap-2 mb-4">
        <Calendar className="w-5 h-5 text-blue-600" />
        <h3 className="text-lg font-bold">Consultation Requests</h3>
      </div>

      {appointments.length === 0 ? (
        <div className="bg-white dark:bg-gray-900 rounded-3xl p-12 text-center border border-gray-100 dark:border-gray-800 shadow-sm">
          <Calendar className="w-12 h-12 text-gray-200 mx-auto mb-4" />
          <h3 className="text-xl font-semibold">No appointments scheduled</h3>
        </div>
      ) : (
        <div className="grid gap-4">
          {appointments.map((appt, idx) => (
            <motion.div
              key={appt.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white dark:bg-gray-900 rounded-2xl p-6 border border-gray-100 dark:border-gray-800 shadow-sm flex flex-col md:flex-row justify-between items-center gap-6"
            >
              <div className="flex-grow grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-blue-50 dark:bg-blue-900/30 rounded-xl flex items-center justify-center text-blue-600">
                    <User className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 font-bold uppercase tracking-tighter">Patient</p>
                    <p className="font-semibold">{appt.patient_name}</p>
                    <p className="text-xs text-gray-500">{appt.patient_phone || 'No phone'}</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-green-50 dark:bg-green-900/30 rounded-xl flex items-center justify-center text-green-600">
                    <Calendar className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 font-bold uppercase tracking-tighter">Schedule</p>
                    <p className="font-semibold text-sm">{appt.appointment_date}</p>
                    <div className="flex items-center text-xs text-gray-500">
                      <Clock className="w-3 h-3 mr-1" /> {appt.appointment_time}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-amber-50 dark:bg-amber-900/30 rounded-xl flex items-center justify-center text-amber-600">
                    <MessageSquare className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs text-gray-400 font-bold uppercase tracking-tighter">Reported Concern</p>
                    <p className="text-sm text-gray-600 line-clamp-2 italic">"{appt.message || 'Routine Checkup'}"</p>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                {appt.status === 'Pending' ? (
                  <div className="flex gap-2">
                     <Button size="sm" onClick={() => handleUpdateStatus(appt.id, 'Confirmed')} className="bg-green-600 hover:bg-green-700 text-white rounded-xl flex gap-1">
                        <CheckCircle2 className="w-4 h-4" /> Confirm
                      </Button>
                      <Button size="sm" variant="outline" onClick={() => handleUpdateStatus(appt.id, 'Canceled')} className="border-red-200 text-red-600 hover:bg-red-50 rounded-xl flex gap-1">
                        <XCircle className="w-4 h-4" /> Cancel
                      </Button>
                  </div>
                ) : (
                  <div className="flex items-center gap-3">
                     <Button 
                        onClick={() => setSelectedAppt(appt)}
                        className="bg-blue-600 hover:bg-blue-700 text-white rounded-xl flex gap-2"
                        disabled={appt.status === 'Canceled'}
                      >
                        <PlusCircle className="w-4 h-4" /> Prescription
                      </Button>
                      <Button 
                        onClick={() => { setAdmitAppt(appt); fetchInventory(); }}
                        className="bg-red-50 text-red-600 hover:bg-red-100 rounded-xl border border-red-100 flex gap-2"
                        disabled={appt.status === 'Canceled'}
                      >
                        <Activity className="w-4 h-4" /> Admit
                      </Button>
                      <div className="p-2 border border-gray-100 dark:border-gray-800 rounded-xl">
                        <span className={`px-3 py-1 text-[10px] font-bold rounded-full ${
                          appt.status === 'Confirmed' ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'
                        }`}>{appt.status}</span>
                      </div>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* Admission Dialog */}
      <Dialog open={!!admitAppt} onOpenChange={(open) => !open && setAdmitAppt(null)}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-red-600">
              <Activity className="w-5 h-5" /> Allot Emergency Room
            </DialogTitle>
            <DialogDescription>Assign a bed and an available nurse for serious case: <b>{admitAppt?.patient_name}</b></DialogDescription>
          </DialogHeader>
          <div className="py-6 space-y-6">
            <div className="space-y-2">
              <Label>Select Available Bed</Label>
              <Select onValueChange={setSelectedBed}>
                <SelectTrigger className="rounded-xl">
                  <SelectValue placeholder="Select Bed Number" />
                </SelectTrigger>
                <SelectContent>
                  {availableBeds.map(bed => (
                    <SelectItem key={bed.id} value={bed.id.toString()}>{bed.bed_number}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <p className="text-[10px] text-gray-400">Total available beds: {availableBeds.length}</p>
            </div>
            <div className="space-y-2">
              <Label>Assign Free Nurse</Label>
              <Select onValueChange={setSelectedNurse}>
                <SelectTrigger className="rounded-xl">
                  <SelectValue placeholder="Select Nurse" />
                </SelectTrigger>
                <SelectContent>
                  {freeNurses.map(nurse => (
                    <SelectItem key={nurse.id} value={nurse.id.toString()}>{nurse.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button variant="ghost" onClick={() => setAdmitAppt(null)}>Cancel</Button>
            <Button 
                onClick={handleAdmitPatient} 
                disabled={isSubmitting || !selectedBed || !selectedNurse}
                className="bg-red-600 hover:bg-red-700 text-white rounded-xl px-8"
            >
              {isSubmitting ? <Loader2 className="animate-spin" /> : 'Confirm Admission'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Prescription Dialog */}
      <Dialog open={!!selectedAppt} onOpenChange={(open) => !open && setSelectedAppt(null)}>
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <FileText className="w-5 h-5 text-blue-600" />
              Write Prescription
            </DialogTitle>
            <DialogDescription>
              Patient: <b>{selectedAppt?.patient_name}</b> | Date: {selectedAppt?.appointment_date}
            </DialogDescription>
          </DialogHeader>

          <div className="py-4 space-y-4">
            <div className="bg-blue-50 dark:bg-blue-900/10 p-4 rounded-xl border border-blue-100 dark:border-blue-900/30">
               <h4 className="text-xs font-bold text-blue-600 mb-1">PATIENT'S CONCERN</h4>
               <p className="text-sm italic">"{selectedAppt?.message || 'Routine checkup requested.'}"</p>
            </div>
            <div className="space-y-2">
              <Label>Prescription Details (Medicines, Dosage, Advice)</Label>
              <Textarea 
                value={prescriptionText}
                onChange={(e) => setPrescriptionText(e.target.value)}
                placeholder="Take Paracetamol 500mg twice a day for 3 days..." 
                className="min-h-[200px] rounded-2xl resize-none"
              />
            </div>
          </div>

          <DialogFooter>
            <Button variant="ghost" onClick={() => setSelectedAppt(null)}>Cancel</Button>
            <Button 
              onClick={handleAddPrescription} 
              disabled={isSubmitting || !prescriptionText.trim()}
              className="bg-green-600 hover:bg-green-700 text-white rounded-xl px-10"
            >
              {isSubmitting ? <Loader2 className="animate-spin" /> : 'Save & Submit'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
