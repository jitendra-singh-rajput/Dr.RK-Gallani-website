import { useState, useEffect, ChangeEvent, FormEvent } from "react";
import { Calendar, Clock, User, Phone, Clipboard, CheckCircle, Trash2, Shield, CalendarCheck } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Appointment } from "../types";

export default function AppointmentForm() {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    age: "",
    gender: "",
    symptoms: "",
    date: "",
    timeSlot: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  // Load previous appointments from LocalStorage
  useEffect(() => {
    const saved = localStorage.getItem("gallani_appointments");
    if (saved) {
      try {
        setAppointments(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse appointments", e);
      }
    }
  }, []);

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = "Full Name is required";
    else if (formData.name.trim().length < 3) newErrors.name = "Name must be at least 3 letters";

    if (!formData.phone.trim()) newErrors.phone = "Phone Number is required";
    else if (!/^[6-9]\d{9}$/.test(formData.phone.trim())) {
      newErrors.phone = "Please enter a valid 10-digit Indian phone number starting with 6-9";
    }

    if (!formData.age.trim()) newErrors.age = "Age is required";
    else {
      const ageNum = parseInt(formData.age);
      if (isNaN(ageNum) || ageNum <= 0 || ageNum > 115) {
        newErrors.age = "Please enter a valid age (1 - 115)";
      }
    }

    if (!formData.gender) newErrors.gender = "Gender is required";
    if (!formData.symptoms.trim()) newErrors.symptoms = "Brief description of symptoms is required";
    if (!formData.date) newErrors.date = "Preferred date is required";
    
    // Check if date is in the past
    if (formData.date) {
      const selectedDate = new Date(formData.date);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (selectedDate < today) {
        newErrors.date = "Preferred date cannot be in the past";
      } else if (selectedDate.getDay() === 0) {
        newErrors.date = "The clinic is closed on Sundays";
      }
    }

    if (!formData.timeSlot) newErrors.timeSlot = "Preferred time slot is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear validation error on change
    if (errors[name]) {
      setErrors((prev) => {
        const updated = { ...prev };
        delete updated[name];
        return updated;
      });
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    // Simulate Network Request
    setTimeout(() => {
      const newAppointment: Appointment = {
        id: "appt_" + Math.random().toString(36).substr(2, 9),
        name: formData.name.trim(),
        phone: formData.phone.trim(),
        age: parseInt(formData.age),
        gender: formData.gender,
        symptoms: formData.symptoms.trim(),
        date: formData.date,
        timeSlot: formData.timeSlot,
        status: "Confirmed", // Clinically pre-confirmed in local demo
        createdAt: new Date().toISOString(),
      };

      const updated = [newAppointment, ...appointments];
      setAppointments(updated);
      localStorage.setItem("gallani_appointments", JSON.stringify(updated));

      setIsSubmitting(false);
      setShowSuccess(true);
      setFormData({
        name: "",
        phone: "",
        age: "",
        gender: "",
        symptoms: "",
        date: "",
        timeSlot: "",
      });
    }, 1500);
  };

  const handleCancelAppointment = (id: string) => {
    const updated = appointments.map((appt) => 
      appt.id === id ? { ...appt, status: "Cancelled" as const } : appt
    );
    setAppointments(updated);
    localStorage.setItem("gallani_appointments", JSON.stringify(updated));
  };

  const handleDeleteRecord = (id: string) => {
    const updated = appointments.filter((appt) => appt.id !== id);
    setAppointments(updated);
    localStorage.setItem("gallani_appointments", JSON.stringify(updated));
  };

  const morningSlots = [
    "10:00 AM - 11:00 AM",
    "11:00 AM - 12:00 PM",
    "12:00 PM - 01:00 PM",
    "01:00 PM - 02:00 PM",
    "02:00 PM - 02:30 PM",
  ];

  const eveningSlots = [
    "06:00 PM - 07:00 PM",
    "07:00 PM - 08:00 PM",
    "08:00 PM - 09:00 PM",
    "09:00 PM - 09:30 PM",
  ];

  return (
    <section id="appointment" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-sm font-bold text-teal-600 uppercase tracking-widest block mb-2">
            Online Booking
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-display text-slate-900 tracking-tight">
            Schedule Your Clinical Consultation
          </h2>
          <div className="w-16 h-1 bg-teal-700 mx-auto mt-4 rounded-full" />
          <p className="text-slate-500 font-sans mt-4 text-sm max-w-xl mx-auto">
            Book a dedicated consultation slot below. We will hold your slot and confirm your visit immediately. No pre-payment required.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Column: Form & Safety note */}
          <div className="lg:col-span-7">
            <div className="bg-white p-8 sm:p-10 rounded-3xl border border-slate-100 shadow-xl relative overflow-hidden">
              
              <AnimatePresence>
                {showSuccess && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="absolute inset-0 bg-white/95 backdrop-blur-xs flex flex-col items-center justify-center text-center p-8 z-10"
                  >
                    <div className="w-16 h-16 rounded-full bg-teal-50 text-teal-600 flex items-center justify-center mb-6">
                      <CheckCircle className="w-10 h-10" />
                    </div>
                    <h3 className="text-2xl font-bold font-display text-slate-900">
                      Appointment Booking Confirmed!
                    </h3>
                    <p className="text-slate-500 font-sans mt-3 text-sm max-w-sm leading-relaxed">
                      Your slot has been recorded successfully. Please check the active bookings tracker below to review your details.
                    </p>
                    <button
                      onClick={() => setShowSuccess(false)}
                      className="mt-8 px-6 py-2.5 bg-teal-700 hover:bg-teal-600 text-white font-semibold text-sm rounded-xl transition-colors cursor-pointer"
                    >
                      Book Another Slot
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Booking Form */}
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Name field */}
                  <div className="space-y-2">
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center space-x-1">
                      <User className="w-3.5 h-3.5 text-teal-600" />
                      <span>Patient Full Name</span>
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g. Ramesh Kumar"
                      className={`w-full px-4 py-3 border rounded-xl text-slate-800 placeholder-slate-400 focus:outline-hidden focus:ring-2 focus:ring-teal-500/20 text-sm ${
                        errors.name ? "border-red-300 bg-red-50/10" : "border-slate-200"
                      }`}
                    />
                    {errors.name && <p className="text-red-500 text-xs font-semibold">{errors.name}</p>}
                  </div>

                  {/* Phone field */}
                  <div className="space-y-2">
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center space-x-1">
                      <Phone className="w-3.5 h-3.5 text-teal-600" />
                      <span>Phone Number</span>
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="10-Digit Mobile"
                      className={`w-full px-4 py-3 border rounded-xl text-slate-800 placeholder-slate-400 focus:outline-hidden focus:ring-2 focus:ring-teal-500/20 text-sm ${
                        errors.phone ? "border-red-300 bg-red-50/10" : "border-slate-200"
                      }`}
                    />
                    {errors.phone && <p className="text-red-500 text-xs font-semibold">{errors.phone}</p>}
                  </div>

                  {/* Age field */}
                  <div className="space-y-2">
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center space-x-1">
                      <User className="w-3.5 h-3.5 text-teal-600" />
                      <span>Age</span>
                    </label>
                    <input
                      type="number"
                      name="age"
                      value={formData.age}
                      onChange={handleChange}
                      placeholder="e.g. 45"
                      className={`w-full px-4 py-3 border rounded-xl text-slate-800 placeholder-slate-400 focus:outline-hidden focus:ring-2 focus:ring-teal-500/20 text-sm ${
                        errors.age ? "border-red-300 bg-red-50/10" : "border-slate-200"
                      }`}
                    />
                    {errors.age && <p className="text-red-500 text-xs font-semibold">{errors.age}</p>}
                  </div>

                  {/* Gender Field */}
                  <div className="space-y-2">
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                      Gender
                    </label>
                    <select
                      name="gender"
                      value={formData.gender}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 border rounded-xl text-slate-800 focus:outline-hidden focus:ring-2 focus:ring-teal-500/20 text-sm bg-white ${
                        errors.gender ? "border-red-300 bg-red-50/10" : "border-slate-200"
                      }`}
                    >
                      <option value="">Select Gender</option>
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                      <option value="Other">Other</option>
                    </select>
                    {errors.gender && <p className="text-red-500 text-xs font-semibold">{errors.gender}</p>}
                  </div>
                </div>

                {/* Symptoms Textarea */}
                <div className="space-y-2">
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center space-x-1">
                    <Clipboard className="w-3.5 h-3.5 text-teal-600" />
                    <span>Brief Symptoms / Purpose of Visit</span>
                  </label>
                  <textarea
                    name="symptoms"
                    value={formData.symptoms}
                    onChange={handleChange}
                    rows={3}
                    placeholder="Describe symptoms briefly (e.g., Fever since 2 days, Cough, Regular Diabetes checkup)"
                    className={`w-full px-4 py-3 border rounded-xl text-slate-800 placeholder-slate-400 focus:outline-hidden focus:ring-2 focus:ring-teal-500/20 text-sm ${
                      errors.symptoms ? "border-red-300 bg-red-50/10" : "border-slate-200"
                    }`}
                  />
                  {errors.symptoms && <p className="text-red-500 text-xs font-semibold">{errors.symptoms}</p>}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Preferred Date */}
                  <div className="space-y-2">
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center space-x-1">
                      <Calendar className="w-3.5 h-3.5 text-teal-600" />
                      <span>Preferred Date</span>
                    </label>
                    <input
                      type="date"
                      name="date"
                      value={formData.date}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 border rounded-xl text-slate-800 focus:outline-hidden focus:ring-2 focus:ring-teal-500/20 text-sm bg-white ${
                        errors.date ? "border-red-300 bg-red-50/10" : "border-slate-200"
                      }`}
                    />
                    {errors.date && <p className="text-red-500 text-xs font-semibold">{errors.date}</p>}
                  </div>

                  {/* Preferred Time Slot */}
                  <div className="space-y-2">
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center space-x-1">
                      <Clock className="w-3.5 h-3.5 text-teal-600" />
                      <span>Preferred Time Slot</span>
                    </label>
                    <select
                      name="timeSlot"
                      value={formData.timeSlot}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 border rounded-xl text-slate-800 focus:outline-hidden focus:ring-2 focus:ring-teal-500/20 text-sm bg-white ${
                        errors.timeSlot ? "border-red-300 bg-red-50/10" : "border-slate-200"
                      }`}
                    >
                      <option value="">Select Time Slot</option>
                      <optgroup label="Morning Shift (10:00 AM – 2:30 PM)">
                        {morningSlots.map((slot) => (
                          <option key={slot} value={slot}>
                            {slot}
                          </option>
                        ))}
                      </optgroup>
                      <optgroup label="Evening Shift (6:00 PM – 9:30 PM)">
                        {eveningSlots.map((slot) => (
                          <option key={slot} value={slot}>
                            {slot}
                          </option>
                        ))}
                      </optgroup>
                    </select>
                    {errors.timeSlot && <p className="text-red-500 text-xs font-semibold">{errors.timeSlot}</p>}
                  </div>
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 bg-teal-700 text-white font-bold rounded-2xl shadow-lg shadow-teal-700/10 hover:bg-teal-600 transition-all flex items-center justify-center space-x-2 cursor-pointer disabled:bg-slate-350"
                >
                  {isSubmitting ? (
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <>
                      <CalendarCheck className="w-5 h-5" />
                      <span>Confirm Appointment Slot</span>
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>

          {/* Right Column: Appointment Guide & Privacy */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-slate-900 text-white p-8 rounded-3xl space-y-6 shadow-xl relative overflow-hidden">
              <div className="absolute bottom-0 right-0 w-32 h-32 bg-teal-500/10 rounded-full blur-xl -z-10" />
              
              <h3 className="text-lg font-bold font-display text-teal-400">
                Patient Appointment Guidelines
              </h3>
              
              <ul className="space-y-4 font-sans text-sm text-slate-300 leading-relaxed">
                <li className="flex items-start space-x-3">
                  <span className="w-5 h-5 rounded-full bg-teal-500/20 text-teal-400 flex items-center justify-center font-bold text-xs flex-shrink-0 mt-0.5">1</span>
                  <span><strong>Reporting:</strong> Kindly arrive 10-15 minutes prior to your scheduled time slot to facilitate physical baseline logging.</span>
                </li>
                <li className="flex items-start space-x-3">
                  <span className="w-5 h-5 rounded-full bg-teal-500/20 text-teal-400 flex items-center justify-center font-bold text-xs flex-shrink-0 mt-0.5">2</span>
                  <span><strong>Prescriptions:</strong> Bring all historic laboratory test charts, discharge summaries, and ongoing medications.</span>
                </li>
                <li className="flex items-start space-x-3">
                  <span className="w-5 h-5 rounded-full bg-teal-500/20 text-teal-400 flex items-center justify-center font-bold text-xs flex-shrink-0 mt-0.5">3</span>
                  <span><strong>Closed Sunday:</strong> We are strictly closed on Sundays. Online requests booked for Sunday will be rescheduled for Monday.</span>
                </li>
                <li className="flex items-start space-x-3">
                  <span className="w-5 h-5 rounded-full bg-teal-500/20 text-teal-400 flex items-center justify-center font-bold text-xs flex-shrink-0 mt-0.5">4</span>
                  <span><strong>Payments:</strong> We accept cash or convenient UPI transfers. No prior online payment required to secure bookings.</span>
                </li>
              </ul>

              <div className="pt-4 border-t border-slate-800 flex items-start space-x-3 text-xs text-slate-400">
                <Shield className="w-5 h-5 text-teal-500 flex-shrink-0" />
                <p>
                  <strong>Privacy Safeguard:</strong> All submitted clinical symptoms and contact data are strictly processed inside client memory and not shared with advertising third parties.
                </p>
              </div>
            </div>

            {/* Direct Emergency Call Panel */}
            <div className="p-6 bg-teal-50 rounded-3xl border border-teal-100 flex items-center space-x-4">
              <div className="p-3.5 bg-teal-700 text-white rounded-2xl animate-bounce">
                <Phone className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-teal-900">
                  Prefer direct phone booking?
                </h4>
                <p className="text-lg font-bold text-teal-950 font-display mt-0.5">
                  +91 731 491 1280
                </p>
                <span className="text-[10px] font-semibold text-slate-500 block mt-0.5">
                  Available Mon-Sat: 10AM-2:30PM & 6PM-9:30PM
                </span>
              </div>
            </div>
          </div>

        </div>

        {/* Dynamic Appointment History / Tracker Panel */}
        {appointments.length > 0 && (
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-16 bg-white p-6 sm:p-8 rounded-3xl border border-slate-100 shadow-lg"
          >
            <div className="flex justify-between items-center mb-6">
              <div>
                <h3 className="text-lg font-bold font-display text-slate-900">
                  Your Active Bookings Tracker
                </h3>
                <span className="text-xs text-slate-400 block mt-0.5">
                  Manage or review your scheduled clinic appointments stored securely in this browser.
                </span>
              </div>
              <div className="text-xs font-bold uppercase tracking-wider text-teal-700 bg-teal-50 px-3 py-1 rounded-full">
                {appointments.length} Total Registered
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm border-collapse">
                <thead>
                  <tr className="border-b border-slate-100 text-slate-400 font-semibold text-xs uppercase tracking-wider">
                    <th className="py-3 px-4">Patient Name</th>
                    <th className="py-3 px-4">Date & Time</th>
                    <th className="py-3 px-4">Purpose / Symptoms</th>
                    <th className="py-3 px-4">Status</th>
                    <th className="py-3 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-700">
                  {appointments.map((appt) => (
                    <tr key={appt.id} className="hover:bg-slate-50/50 transition-colors">
                      <td className="py-4 px-4">
                        <span className="font-bold text-slate-900 block">{appt.name}</span>
                        <span className="text-xs text-slate-400 block mt-0.5">
                          {appt.gender} • {appt.age} Yrs • {appt.phone}
                        </span>
                      </td>
                      <td className="py-4 px-4 font-medium font-mono text-xs">
                        <span className="block font-bold text-slate-800">{appt.date}</span>
                        <span className="block text-slate-500 mt-0.5">{appt.timeSlot}</span>
                      </td>
                      <td className="py-4 px-4 max-w-xs truncate text-xs text-slate-500">
                        {appt.symptoms}
                      </td>
                      <td className="py-4 px-4">
                        <span className={`inline-flex items-center space-x-1 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                          appt.status === "Confirmed" 
                            ? "bg-green-50 text-green-700"
                            : appt.status === "Cancelled"
                            ? "bg-rose-50 text-rose-700"
                            : "bg-amber-50 text-amber-700"
                        }`}>
                          <span className={`w-1.5 h-1.5 rounded-full ${
                            appt.status === "Confirmed" 
                              ? "bg-green-600"
                              : appt.status === "Cancelled"
                              ? "bg-rose-600"
                              : "bg-amber-600"
                          }`} />
                          <span>{appt.status}</span>
                        </span>
                      </td>
                      <td className="py-4 px-4 text-right space-x-2">
                        {appt.status === "Confirmed" && (
                          <button
                            onClick={() => handleCancelAppointment(appt.id)}
                            className="px-3 py-1 border border-rose-200 text-rose-600 rounded-lg text-xs font-semibold hover:bg-rose-50 cursor-pointer transition-colors"
                          >
                            Cancel Slot
                          </button>
                        )}
                        <button
                          onClick={() => handleDeleteRecord(appt.id)}
                          className="p-1.5 hover:bg-slate-100 rounded-lg text-slate-400 hover:text-slate-600 cursor-pointer transition-colors inline-flex"
                          aria-label="Delete Record"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        )}

      </div>
    </section>
  );
}
