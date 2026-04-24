import { useState, useEffect } from 'react';
import axios from 'axios';
import { 
  Users, Briefcase, Calendar, Plus, Trash2, 
  Loader2, Activity, Download,
  TrendingUp, CheckCircle2, XCircle,
  Hospital, UserCheck
} from 'lucide-react';
import { motion } from 'motion/react';
import { toast } from 'sonner';
import { 
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter 
} from '../ui/dialog';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Button } from '../ui/button';
import { API_URL } from '../../contexts/AuthContext';

interface Stats {
  total_doctors: number;
  total_patients: number;
  total_appointments: number;
  total_income: number;
  monthly_income: number;
  patient_stats: {
    age_distribution: Record<string, number>;
  };
  total_beds: number;
  available_beds: number;
}

interface Doctor {
  id: number;
  name: string;
  speciality: string;
  experience: number;
  phone?: string;
  email?: string;
}


interface Appointment {
  id: number;
  patient_name: string;
  appointment_date: string;
  appointment_time: string;
  status: string;
}

interface Nurse {
  id: number;
  name: string;
  specialty?: string;
  phone?: string;
  is_busy: boolean;
}

interface Admission {
  id: number;
  patient_name: string;
  doctor_name: string;
  bed_number: string;
  nurse_name: string;
  admitted_at: string;
  status: string;
}

export function AdminPanel({ token }: { token: string }) {
  const [stats, setStats] = useState<Stats | null>(null);
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [nurses, setNurses] = useState<Nurse[]>([]);
  const [admissions, setAdmissions] = useState<Admission[]>([]);
  
  const [isLoading, setIsLoading] = useState(true);
  const [isAddDoctorOpen, setIsAddDoctorOpen] = useState(false);
  const [isAddNurseOpen, setIsAddNurseOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const fetchData = async () => {
    try {
      const [statsRes, doctorsRes, apptsRes, nursesRes, admissionsRes] = await Promise.all([
        axios.get(`${API_URL}/dashboard/stats`, { headers: { Authorization: `Bearer ${token}` } }),
        axios.get(`${API_URL}/doctors`),
        axios.get(`${API_URL}/appointments/`, { headers: { Authorization: `Bearer ${token}` } }),
        axios.get(`${API_URL}/inpatient/nurses`, { headers: { Authorization: `Bearer ${token}` } }),
        axios.get(`${API_URL}/inpatient/admissions`, { headers: { Authorization: `Bearer ${token}` } })
      ]);
      setStats(statsRes.data);
      setDoctors(doctorsRes.data);
      setAppointments(apptsRes.data);
      setNurses(nursesRes.data);
      setAdmissions(admissionsRes.data);
    } catch (err) {
      console.error("Failed to fetch admin data", err);
      toast.error("Failed to load dashboard data");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [token]);

  const handleUpdateStatus = async (id: number, status: string) => {
    try {
      await axios.put(`${API_URL}/appointments/${id}/status`, { status }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      toast.success(`Appointment set to ${status}`);
      fetchData();
    } catch (err) {
      toast.error("Failed to update status");
    }
  };

  const handleAddNurse = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    const formData = new FormData(e.currentTarget);
    try {
        await axios.post(`${API_URL}/inpatient/nurses`, {
            name: formData.get('name'),
            specialty: formData.get('specialty'),
            phone: formData.get('phone')
        }, { headers: { Authorization: `Bearer ${token}` } });
        toast.success("Nurse added to hospital directory");
        setIsAddNurseOpen(false);
        fetchData();
    } catch (err) {
        toast.error("Failed to add nurse");
    } finally {
        setIsSubmitting(false);
    }
  };

  const handleDeleteNurse = async (id: number) => {
    if (!confirm("Delete this nurse profile?")) return;
    try {
        await axios.delete(`${API_URL}/inpatient/nurses/${id}`, {
            headers: { Authorization: `Bearer ${token}` }
        });
        toast.success("Nurse removed");
        fetchData();
    } catch (err: any) {
        toast.error(err.response?.data?.detail || "Failed to delete nurse");
    }
  };

  const handleDischarge = async (admissionId: number) => {
    if (!confirm("Are you sure you want to discharge this patient?")) return;
    setIsSubmitting(true);
    try {
        await axios.put(`${API_URL}/inpatient/discharge/${admissionId}`, {}, {
            headers: { Authorization: `Bearer ${token}` }
        });
        toast.success("Patient Discharged!");
        fetchData();
    } catch (err) {
        toast.error("Discharge failed");
    } finally {
        setIsSubmitting(false);
    }
  };

  const handleDownloadAnalytics = async () => {
    try {
      const response = await axios.get(`${API_URL}/appointments/reports/analytics/pdf`, {
        headers: { Authorization: `Bearer ${token}` },
        responseType: 'blob'
      });
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `hospital_analytics_report.pdf`);
      document.body.appendChild(link);
      link.click();
      link.remove();
      toast.success("Professional Analytics PDF Downloaded");
    } catch (err) {
      toast.error("Analytics export failed");
    }
  };

  const handleAddDoctor = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    const formData = new FormData(e.currentTarget);
    const data = {
      name: formData.get('name'),
      speciality: formData.get('speciality'),
      experience: parseInt(formData.get('experience') as string),
      email: formData.get('email'),
      phone: formData.get('phone'),
      image_url: formData.get('image_url') || null,
    };
    try {
      await axios.post(`${API_URL}/doctors`, data, {
        headers: { Authorization: `Bearer ${token}` }
      });
      toast.success("Doctor added and account created!");
      setIsAddDoctorOpen(false);
      fetchData();
    } catch (err: any) {
      toast.error("Failed to add doctor");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeleteDoctor = async (id: number) => {
    if (!confirm("Are you sure?")) return;
    try {
      await axios.delete(`${API_URL}/doctors/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      toast.success("Doctor deleted");
      fetchData();
    } catch (err) {
      toast.error("Failed to delete doctor");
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
      link.setAttribute('download', `hospital_report.${format}`);
      document.body.appendChild(link);
      link.click();
      link.remove();
      toast.success(`Full ${format.toUpperCase()} Report downloaded`);
    } catch (err) {
      toast.error(`Export failed`);
    }
  };

  if (isLoading) return <div className="flex justify-center p-12"><Loader2 className="animate-spin" /></div>;

  return (
    <div className="space-y-8">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { label: 'Doctors', value: stats?.total_doctors, icon: Briefcase, color: 'blue' },
          { label: 'Patients', value: stats?.total_patients, icon: Users, color: 'green' },
          { label: 'Appts', value: stats?.total_appointments, icon: Calendar, color: 'purple' },
          { label: 'Beds Free', value: `${stats?.available_beds}/${stats?.total_beds}`, icon: Hospital, color: 'red' },
        ].map((item, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: idx * 0.05 }}
            className="bg-white dark:bg-gray-900 p-6 rounded-3xl border border-gray-100 dark:border-gray-800 shadow-sm"
          >
            <div className="flex items-center justify-between mb-4">
              <div className={`p-3 bg-${item.color}-50 dark:bg-${item.color}-900/20 rounded-2xl text-${item.color}-600 dark:text-${item.color}-400`}>
                <item.icon className="w-5 h-5" />
              </div>
              <Activity className="w-4 h-4 text-gray-200" />
            </div>
            <p className="text-gray-500 text-xs font-bold uppercase tracking-widest">{item.label}</p>
            <h3 className="text-2xl font-black text-gray-900 dark:text-white mt-1">{item.value}</h3>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
            {/* Revenue Overview */}
            <div className="bg-white dark:bg-gray-900 p-8 rounded-3xl border border-gray-100 dark:border-gray-800 shadow-sm flex items-center justify-between">
                <div className="flex items-center gap-6">
                    <div className="p-4 bg-green-100 dark:bg-green-900/30 rounded-2xl text-green-600">
                        <TrendingUp className="w-8 h-8" />
                    </div>
                    <div>
                        <h4 className="text-gray-500 text-sm font-bold uppercase tracking-widest">Revenue Overview</h4>
                        <div className="flex items-baseline gap-2 mt-1">
                            <span className="text-4xl font-black text-gray-900 dark:text-white">₹{stats?.total_income.toLocaleString()}</span>
                            <span className="text-sm font-bold text-green-500">+ ₹{stats?.monthly_income.toLocaleString()} this month</span>
                        </div>
                    </div>
                </div>
                <Button onClick={handleDownloadAnalytics} className="bg-blue-600 hover:bg-blue-700 text-white rounded-2xl flex gap-2 py-6 px-8 font-bold">
                    <Download className="w-5 h-5" /> REPORT
                </Button>
            </div>

            {/* Active Admissions */}
            <div className="bg-white dark:bg-gray-900 rounded-3xl border border-gray-100 dark:border-gray-800 shadow-sm overflow-hidden">
                <div className="p-6 border-b border-gray-50 flex items-center justify-between">
                    <h2 className="text-xl font-bold flex items-center gap-3">
                        <Hospital className="w-6 h-6 text-red-600" />
                        Ward Management (Billing & Discharge)
                    </h2>
                    <span className="px-3 py-1 bg-red-50 text-red-600 text-xs font-bold rounded-full">{admissions.length} ACTIVE</span>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-gray-50 text-[10px] uppercase font-black text-gray-400 tracking-widest">
                            <tr>
                                <th className="px-6 py-4">Patient</th>
                                <th className="px-6 py-4">Stay Location</th>
                                <th className="px-6 py-4">Care Team</th>
                                <th className="px-6 py-4">Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50 dark:divide-gray-800">
                            {admissions.length === 0 ? (
                                <tr><td colSpan={4} className="p-8 text-center text-gray-400 italic">No patients currently admitted</td></tr>
                            ) : admissions.map(adm => (
                                <tr key={adm.id} className="text-sm">
                                    <td className="px-6 py-4 font-bold">{adm.patient_name}</td>
                                    <td className="px-6 py-4"><span className="bg-blue-50 text-blue-600 px-2 py-1 rounded-md text-xs font-bold">{adm.bed_number}</span></td>
                                    <td className="px-6 py-4">
                                        <div className="text-[10px] font-bold text-gray-400 uppercase">DOC: {adm.doctor_name}</div>
                                        <div className="text-[10px] font-bold text-green-600 uppercase">NURSE: {adm.nurse_name}</div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <Button size="sm" onClick={() => handleDischarge(adm.id)} className="bg-red-600 hover:bg-red-700 text-white font-bold px-4 rounded-xl text-xs">DISCHARGE</Button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
            
            {/* Appointments */}
            <div className="bg-white dark:bg-gray-900 rounded-3xl border border-gray-100 dark:border-gray-800 shadow-sm overflow-hidden">
                <div className="p-6 border-b border-gray-50 flex items-center justify-between">
                    <h2 className="text-xl font-bold flex items-center gap-2"><Calendar className="w-5 h-5 text-purple-600" /> Consultations</h2>
                    <div className="flex gap-2">
                        <Button variant="outline" size="sm" onClick={() => handleDownloadReport('pdf')} className="rounded-xl border-red-200 text-red-600">PDF</Button>
                    </div>
                </div>
                <div className="max-h-[400px] overflow-y-auto">
                    <table className="w-full text-left">
                        <thead className="bg-gray-50 text-[10px] uppercase font-black text-gray-400 tracking-widest sticky top-0">
                            <tr>
                                <th className="px-6 py-4">Patient</th>
                                <th className="px-6 py-4">Status</th>
                                <th className="px-6 py-4">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50">
                            {appointments.map(appt => (
                                <tr key={appt.id} className="hover:bg-gray-50 transition-colors">
                                    <td className="px-6 py-4 font-medium">{appt.patient_name}</td>
                                    <td className="px-6 py-4 text-xs font-bold">{appt.status}</td>
                                    <td className="px-6 py-4">
                                        {appt.status === 'Pending' && (
                                            <div className="flex gap-2">
                                                <button onClick={() => handleUpdateStatus(appt.id, 'Confirmed')} className="text-green-500"><CheckCircle2 className="w-5 h-5" /></button>
                                                <button onClick={() => handleUpdateStatus(appt.id, 'Canceled')} className="text-red-400"><XCircle className="w-5 h-5" /></button>
                                            </div>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>

        <div className="space-y-8">
            <div className="bg-white dark:bg-gray-900 rounded-3xl border border-gray-100 dark:border-gray-800 shadow-sm overflow-hidden">
                <div className="p-6 border-b border-gray-50 flex items-center justify-between">
                    <h2 className="text-xl font-bold flex items-center gap-2">
                        <UserCheck className="w-6 h-6 text-green-600" />
                        Nurses
                    </h2>
                    <Button size="sm" onClick={() => setIsAddNurseOpen(true)} className="rounded-xl bg-green-600"><Plus className="w-4 h-4" /></Button>
                </div>
                <div className="overflow-x-auto max-h-[300px]">
                    <table className="w-full text-left">
                        <tbody className="divide-y divide-gray-50">
                            {nurses.map(nurse => (
                                <tr key={nurse.id} className="hover:bg-gray-50">
                                    <td className="px-6 py-4">
                                        <p className="font-bold text-sm">{nurse.name}</p>
                                        <p className="text-[10px] uppercase font-black tracking-tighter text-gray-400">{nurse.specialty || 'General Nursing'}</p>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className={`px-2 py-1 rounded-full text-[9px] font-black ${nurse.is_busy ? 'bg-red-50 text-red-600' : 'bg-green-50 text-green-600'}`}>
                                            {nurse.is_busy ? 'BUSY' : 'FREE'}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <button onClick={() => handleDeleteNurse(nurse.id)} className="text-red-300 hover:text-red-600"><Trash2 className="w-4 h-4" /></button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            <div className="bg-white dark:bg-gray-900 rounded-3xl border border-gray-100 dark:border-gray-800 shadow-sm overflow-hidden">
                <div className="p-6 border-b border-gray-50 flex items-center justify-between">
                    <h2 className="text-xl font-bold flex items-center gap-2">
                        <Briefcase className="w-6 h-6 text-blue-600" />
                        Doctors
                    </h2>
                    <Button size="sm" onClick={() => setIsAddDoctorOpen(true)} className="rounded-xl bg-blue-600"><Plus className="w-4 h-4" /></Button>
                </div>
                <div className="overflow-x-auto max-h-[300px]">
                    <table className="w-full text-left font-sans">
                        <tbody className="divide-y divide-gray-50">
                            {doctors.map(doc => (
                                <tr key={doc.id} className="hover:bg-gray-50">
                                    <td className="px-6 py-4">
                                        <p className="font-bold text-sm">{doc.name}</p>
                                        <div className="flex flex-col">
                                          <p className="text-[10px] font-black tracking-widest text-gray-400 uppercase">{doc.speciality}</p>
                                          {doc.email && <p className="text-[10px] text-blue-500 font-medium">{doc.email}</p>}
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <button onClick={() => handleDeleteDoctor(doc.id)} className="text-red-300 hover:text-red-600"><Trash2 className="w-4 h-4" /></button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
      </div>

      {/* Add Nurse Dialog */}
      <Dialog open={isAddNurseOpen} onOpenChange={setIsAddNurseOpen}>
          <DialogContent className="sm:max-w-[400px]">
              <DialogHeader>
                  <DialogTitle>Add Nurse to Directory</DialogTitle>
                  <DialogDescription>New nurses will be available for emergency allotments immediately.</DialogDescription>
              </DialogHeader>
              <form onSubmit={handleAddNurse} className="space-y-4 pt-4">
                  <div className="space-y-2"><Label>Full Name</Label><Input name="name" required placeholder="Nurse Name" /></div>
                  <div className="space-y-2"><Label>Specialty</Label><Input name="specialty" placeholder="ICU / General / Peds" /></div>
                  <div className="space-y-2"><Label>Phone</Label><Input name="phone" placeholder="+91..." /></div>
                  <DialogFooter><Button disabled={isSubmitting} className="bg-green-600 rounded-xl px-10 text-white">SAVE NURSE</Button></DialogFooter>
              </form>
          </DialogContent>
      </Dialog>

      {/* Add Doctor Dialog */}
      <Dialog open={isAddDoctorOpen} onOpenChange={setIsAddDoctorOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Add New Medical Staff</DialogTitle>
            <DialogDescription>Create a record and a login account for a new doctor.</DialogDescription>
          </DialogHeader>
          <form onSubmit={handleAddDoctor} className="space-y-4 py-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <Input id="name" name="name" required placeholder="Dr. Smith" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="speciality">Speciality</Label>
                <Input id="speciality" name="speciality" required placeholder="Cardiology" />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Login Email</Label>
              <Input id="email" name="email" type="email" required placeholder="doctor@hospital.com" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="experience">Experience (Years)</Label>
                <Input id="experience" name="experience" type="number" required placeholder="5" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number</Label>
                <Input id="phone" name="phone" placeholder="+123456789" />
              </div>
            </div>
            <DialogFooter>
              <Button type="submit" disabled={isSubmitting} className="bg-blue-600 text-white rounded-xl">
                {isSubmitting ? <Loader2 className="animate-spin" /> : '🚀 SAVE DOCTOR DATA'}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

    </div>
  );
}
