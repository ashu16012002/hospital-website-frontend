import { useState, useEffect } from "react";
import { Calendar, Award, Loader2, CheckCircle2 } from "lucide-react";
import { motion } from "motion/react";
import { ImageWithFallback } from "../figma/ImageWithFallback";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter
} from "../ui/dialog";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Textarea } from "../ui/textarea";
import { toast } from "sonner";
import { useAuth, API_URL } from "../../contexts/AuthContext";
import { useNavigate } from "react-router";

interface Doctor {
  id: number;
  name: string;
  speciality: string;
  experience: number;
  image_url: string | null;
}

const DEFAULT_DOCTORS: Doctor[] = [
  { id: 1, name: "Dr. Rajesh Sharma", speciality: "Cardiologist", experience: 15, image_url: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=1000&auto=format&fit=crop" },
  { id: 2, name: "Dr. Priya Patel", speciality: "Pediatrician", experience: 12, image_url: "https://images.unsplash.com/photo-1559839734-2b71f1536783?q=80&w=1000&auto=format&fit=crop" },
  { id: 3, name: "Dr. Amit Kumar", speciality: "Neurologist", experience: 18, image_url: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?q=80&w=1000&auto=format&fit=crop" },
  { id: 4, name: "Dr. Sneha Desai", speciality: "Orthopedic Surgeon", experience: 14, image_url: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?q=80&w=1000&auto=format&fit=crop" },
];

export function DoctorsSection() {
  const [doctors, setDoctors] = useState<Doctor[]>(DEFAULT_DOCTORS);
  const [loading, setLoading] = useState(true);
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { user, token } = useAuth();
  const navigate = useNavigate();

  // Fetch doctors from backend
  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        const response = await fetch(`${API_URL}/doctors`);
        if (!response.ok) throw new Error("Failed to fetch doctors");
        const data = await response.json();
        setDoctors(data);
      } catch (error) {
        console.error("Error fetching doctors:", error);
        toast.error("Could not load doctors. Is the backend running?");
      } finally {
        setLoading(false);
      }
    };

    fetchDoctors();
  }, []);

  const handleBookingSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!selectedDoctor) return;

    setIsSubmitting(true);
    const formData = new FormData(e.currentTarget);

    const bookingData = {
      patient_name: formData.get("name"),
      patient_email: formData.get("email"),
      patient_phone: formData.get("phone"),
      doctor_id: selectedDoctor.id,
      appointment_date: formData.get("date"),
      appointment_time: formData.get("time"),
      message: formData.get("message"),
    };

    try {
      const response = await fetch(`${API_URL}/appointments/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify(bookingData),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.detail || "Booking failed");
      }

      toast.success("Appointment booked successfully!", {
        description: `Your appointment with ${selectedDoctor.name} has been scheduled.`,
        icon: <CheckCircle2 className="w-5 h-5 text-green-500" />,
      });

      setIsBookingOpen(false);
    } catch (error: any) {
      toast.error("Booking failed", {
        description: error.message || "Please try again later.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const openBookingModal = (doctor: Doctor) => {
    if (!token) {
      toast.error("Authentication Required", {
        description: "Please login to book an appointment.",
        action: {
          label: "Login",
          onClick: () => navigate("/login")
        }
      });
      return;
    }
    setSelectedDoctor(doctor);
    setIsBookingOpen(true);
  };

  if (loading) {
    return (
      <div className="py-20 flex flex-col items-center justify-center min-h-[400px]">
        <Loader2 className="w-12 h-12 text-blue-600 animate-spin mb-4" />
        <p className="text-gray-600 dark:text-gray-400">Loading our expert doctors...</p>
      </div>
    );
  }

  return (
    <section id="doctors" className="py-20 bg-gradient-to-br from-blue-50 to-green-50 dark:from-gray-900 dark:to-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-block px-4 py-2 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-full text-sm font-medium mb-4">
            Our Doctors
          </div>
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Meet Our Expert Doctors
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Our team of experienced medical professionals is dedicated to providing you with the best healthcare services.
          </p>
        </div>

        {doctors.length === 0 ? (
          <div className="text-center py-10 bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-dashed border-gray-300 dark:border-gray-700">
            <p className="text-gray-500">No doctors found. Did you seed the database?</p>
            <p className="text-sm mt-2">Visit {API_URL}/docs to seed initial data.</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {doctors.map((doctor, index) => (
              <motion.div
                key={doctor.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                viewport={{ once: true }}
                className="bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-md hover:shadow-2xl transition-all group border border-gray-100 dark:border-gray-700"
              >
                <div className="relative overflow-hidden h-72">
                  <ImageWithFallback
                    src={doctor.image_url || "https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=1000&auto=format&fit=crop"}
                    alt={doctor.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-blue-900/80 dark:from-gray-900/90 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                    {doctor.name}
                  </h3>
                  <p className="text-blue-600 dark:text-blue-400 font-medium mb-3">{doctor.speciality}</p>
                  <div className="flex items-center text-gray-600 dark:text-gray-400 text-sm mb-4">
                    <Award className="w-4 h-4 mr-2" />
                    <span>{doctor.experience} Years Experience</span>
                  </div>




                  <button
                    onClick={() => openBookingModal(doctor)}
                    className="w-full flex items-center justify-center space-x-2 px-4 py-2 bg-gradient-to-r from-blue-600 to-blue-700 dark:from-blue-500 dark:to-blue-600 text-white rounded-lg hover:shadow-lg transition-all"
                  >
                    <Calendar className="w-4 h-4" />
                    <span>Book Appointment</span>
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      <Dialog open={isBookingOpen} onOpenChange={setIsBookingOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-blue-900 dark:text-white">Book an Appointment</DialogTitle>
            <DialogDescription>
              Fill out the form below to book your appointment with <span className="font-semibold text-blue-600 dark:text-blue-400">{selectedDoctor?.name}</span>.
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleBookingSubmit} className="space-y-4 py-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <Input id="name" name="name" defaultValue={user?.full_name || ""} placeholder="John Doe" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" name="email" type="email" defaultValue={user?.email || ""} placeholder="john@example.com" required />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number</Label>
                <Input id="phone" name="phone" placeholder="+91 1234567890" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="date">Appointment Date</Label>
                <Input id="date" name="date" type="date" required min={new Date().toISOString().split('T')[0]} />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="time">Preferred Time</Label>
              <Input id="time" name="time" placeholder="e.g. 10:30 AM" required />
            </div>

            <div className="space-y-2">
              <Label htmlFor="message">Message (Optional)</Label>
              <Textarea id="message" name="message" placeholder="Briefly describe your concern..." rows={3} />
            </div>

            <DialogFooter className="pt-4">
              <Button
                type="button"
                variant="outline"
                onClick={() => setIsBookingOpen(false)}
                disabled={isSubmitting}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                className="bg-gradient-to-r from-blue-600 to-blue-700 text-white"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Booking...
                  </>
                ) : (
                  "Confirm Booking"
                )}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </section>
  );
}