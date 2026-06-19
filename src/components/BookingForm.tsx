'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldAlert, CheckCircle, Calendar, MapPin, User, Phone, Mail, FileText, Check, Loader2, ArrowRight, ArrowLeft } from 'lucide-react';

// Cities config aligning exactly with the 7 major Indian cities
const cities = [
  { id: 'pune', name: 'Pune', x: 80, y: 125, activeEngineers: 28, completedInspections: 8400 },
  { id: 'mumbai', name: 'Mumbai', x: 72, y: 120, activeEngineers: 42, completedInspections: 14200 },
  { id: 'bengaluru', name: 'Bengaluru', x: 92, y: 156, activeEngineers: 35, completedInspections: 10900 },
  { id: 'hyderabad', name: 'Hyderabad', x: 102, y: 138, activeEngineers: 24, completedInspections: 6200 },
  { id: 'chennai', name: 'Chennai', x: 110, y: 160, activeEngineers: 19, completedInspections: 4800 },
  { id: 'ahmedabad', name: 'Ahmedabad', x: 62, y: 98, activeEngineers: 15, completedInspections: 3100 },
  { id: 'delhi', name: 'Delhi', x: 92, y: 55, activeEngineers: 38, completedInspections: 11500 },
];

const servicesList = [
  { id: 'inspection', name: 'Moisture Audit Survey', description: 'Full property dampness and structural survey conducted by civil engineers' },
  { id: 'waterproofing', name: 'Crystalline Waterproofing Barrier', description: 'Engineered wet-area, terrace, and basement chemical barrier blueprints' },
  { id: 'leak-detection', name: 'Non-Destructive Moisture Mapping', description: 'Non-invasive acoustic pipeline tracking and infrared scans' },
  { id: 'repair', name: 'Structural Concrete Restoration', description: 'Epoxy injections, carbon wrap, and micro-concrete restorations' },
  { id: 'painting', name: 'Hydrophobic Protection Coating', description: 'Elastic crack-bridging exterior wall shielding' },
  { id: 'interiors', name: 'Bathroom Masonry & Renovation', description: 'Epoxy grouting, plumbing transformation, and structural finishes' },
];

export default function BookingForm({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [step, setStep] = useState(1);
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [selectedCity, setSelectedCity] = useState<string>('pune');
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    date: '',
    symptoms: '',
  });

  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitProgress, setSubmitProgress] = useState<string[]>([]);
  const [isSuccess, setIsSuccess] = useState(false);

  if (!isOpen) return null;

  const handleToggleService = (id: string) => {
    if (selectedServices.includes(id)) {
      setSelectedServices(selectedServices.filter((s) => s !== id));
    } else {
      setSelectedServices([...selectedServices, id]);
    }
  };

  const validateField = (name: string, value: string) => {
    let errorMsg = '';
    if (name === 'name') {
      if (!value.trim()) errorMsg = 'Full name is required';
    } else if (name === 'phone') {
      if (!value.match(/^\d{10}$/)) errorMsg = 'Enter a valid 10-digit phone number';
    } else if (name === 'email') {
      if (!value.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) errorMsg = 'Enter a valid email address';
    } else if (name === 'date') {
      if (!value) errorMsg = 'Please select a preferred date';
    }
    setErrors((prev) => ({ ...prev, [name]: errorMsg }));
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    validateField(name, value);
  };

  const validateStep3 = () => {
    const newErrors: { [key: string]: string } = {};
    if (!formData.name.trim()) newErrors.name = 'Full name is required';
    if (!formData.phone.match(/^\d{10}$/)) newErrors.phone = 'Enter a valid 10-digit number';
    if (!formData.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) newErrors.email = 'Enter a valid email address';
    if (!formData.date) newErrors.date = 'Please select a preferred date';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const executeSubmission = async () => {
    if (!validateStep3()) return;
    
    setIsSubmitting(true);
    setSubmitProgress([]);

    const messages = [
      'Validating selected restoration focus...',
      'Assigning structural engineer...',
      'Preparing customized schedule...',
      'Generating schedule reference...',
    ];

    for (let i = 0; i < messages.length; i++) {
      await new Promise((r) => setTimeout(r, 600));
      setSubmitProgress((prev) => [...prev, messages[i]]);
    }

    await new Promise((r) => setTimeout(r, 400));
    setIsSubmitting(false);
    setIsSuccess(true);
  };

  const selectedCityDetails = cities.find((c) => c.id === selectedCity);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-[#1C1E21]/80 backdrop-blur-md cursor-none"
      />

      {/* Form Card Container */}
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.95, opacity: 0 }}
        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        className="relative bg-brand-bg border border-brand-border/60 w-full max-w-4xl p-6 md:p-8 overflow-hidden z-10 flex flex-col max-h-[90vh] rounded-none shadow-2xl transition-theme"
      >
        {/* Modal Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-brand-fg/50 hover:text-brand-terracotta transition-colors z-20 cursor-none font-sans text-[11px] uppercase tracking-widest border border-brand-border/60 px-3 py-1.5 bg-brand-card/40 transition-theme"
        >
          Close
        </button>

        {/* Progress indicator */}
        {!isSubmitting && !isSuccess && (
          <div className="mb-6 mt-2 select-none">
            <div className="flex justify-between items-baseline text-[11px] uppercase font-sans tracking-widest text-brand-fg/50 mb-2 transition-theme">
              <span>Step 0{step} of 03</span>
              <span className="text-brand-terracotta font-bold">
                {step === 1 ? 'Select Discipline' : step === 2 ? 'Select Operational Hub' : 'Inspection Record'}
              </span>
            </div>
            
            <div className="w-full h-[2px] bg-brand-border/20 relative transition-theme">
              <motion.div
                className="h-full bg-brand-terracotta"
                style={{ width: `${(step / 3) * 100}%` }}
                transition={{ type: 'spring', stiffness: 200, damping: 20 }}
              />
            </div>
          </div>
        )}

        {/* Content Box */}
        <div className="flex-1 overflow-y-auto no-scrollbar relative min-h-0 py-4">
          <AnimatePresence mode="wait">
            
            {/* Loading screen */}
            {isSubmitting && (
              <motion.div
                key="submitting"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="h-full flex flex-col justify-center items-center py-12 font-sans text-xs text-brand-terracotta transition-theme"
              >
                <Loader2 size={24} className="animate-spin text-brand-terracotta mb-6" />
                <div className="max-w-md w-full border border-brand-border/60 bg-brand-card/40 p-5 rounded-none transition-theme">
                  <div className="text-[9.5px] text-brand-fg/40 uppercase mb-3 font-bold tracking-widest transition-theme">Scheduling Restoration Audit</div>
                  <div className="flex flex-col gap-2">
                    {submitProgress.map((msg, i) => (
                      <div key={i} className="flex items-center gap-2">
                        <Check size={10} className="text-brand-terracotta" />
                        <span className="text-brand-fg/80 transition-theme">{msg}</span>
                      </div>
                    ))}
                    <span className="animate-pulse opacity-50 text-brand-terracotta">Please wait...</span>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Success screen */}
            {isSuccess && (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="h-full flex flex-col justify-center items-center py-8 text-center select-none"
              >
                <div className="w-14 h-14 rounded-full bg-brand-terracotta/5 border border-brand-terracotta flex items-center justify-center text-brand-terracotta mb-6 transition-theme">
                  <CheckCircle size={28} />
                </div>
                
                <h3 className="font-display text-2xl font-normal uppercase tracking-wider text-brand-fg mb-3 transition-theme">
                  Audit Slot Reserved
                </h3>
                
                <p className="text-xs text-brand-fg/60 max-w-sm mb-6 leading-relaxed font-sans font-light transition-theme">
                  Your structural diagnostic schedule has been logged. A certified civil engineer will contact you within 2 hours to confirm your scheduled moisture audit.
                </p>

                {/* Receipt Card */}
                <div className="border-[0.5px] border-brand-border/60 bg-brand-card/60 max-w-sm w-full p-5 text-left font-sans text-[12px] text-brand-fg/75 mb-8 transition-theme">
                  <div className="border-b border-brand-border/40 pb-2.5 mb-2.5 flex justify-between font-bold text-brand-terracotta transition-theme">
                    <span>SCHEDULE VOUCHER</span>
                    <span>#{Math.floor(100000 + Math.random() * 900000)}</span>
                  </div>
                  <div className="flex flex-col gap-2 text-brand-fg/80 transition-theme">
                    <div><span className="text-brand-fg/45 font-bold mr-1">NAME:</span> {formData.name}</div>
                    <div><span className="text-brand-fg/45 font-bold mr-1">CONTACT:</span> +91 {formData.phone}</div>
                    <div><span className="text-brand-fg/45 font-bold mr-1">REGIONAL HUB:</span> {selectedCityDetails?.name} (Engineers Deployed: {selectedCityDetails?.activeEngineers})</div>
                    <div><span className="text-brand-fg/45 font-bold mr-1">SCHEDULED DATE:</span> {formData.date}</div>
                    <div className="border-t border-brand-border/40 pt-2 mt-1 transition-theme">
                      <span className="text-brand-fg/45 font-bold block mb-1">SELECTED AREAS:</span>
                      <div className="text-[10px] text-brand-terracotta flex flex-wrap gap-1">
                        {selectedServices.map(s => (
                          <span key={s} className="bg-brand-terracotta/5 border border-brand-terracotta/25 px-1 py-0.5 uppercase font-bold transition-theme">
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <button
                  onClick={onClose}
                  className="px-6 py-3 bg-transparent border border-brand-fg hover:bg-brand-terracotta hover:border-brand-terracotta hover:text-white text-[11px] font-bold uppercase tracking-widest transition-all duration-300 cursor-none transition-theme"
                >
                  Close Document
                </button>
              </motion.div>
            )}

            {/* Step 1: Service Selection */}
            {step === 1 && !isSubmitting && !isSuccess && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 15 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -15 }}
                className="flex flex-col gap-6"
              >
                <div>
                  <h3 className="font-display text-xl font-normal uppercase tracking-wider text-brand-fg mb-1 transition-theme">
                    Select Inspection Focus Area
                  </h3>
                  <p className="text-xs text-brand-fg/50 font-sans font-light transition-theme">
                    Choose one or more areas that require civil structural diagnosis.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {servicesList.map((service) => {
                    const isSelected = selectedServices.includes(service.id);
                    return (
                      <div
                        key={service.id}
                        onClick={() => handleToggleService(service.id)}
                        className={`border p-5 transition-all duration-300 cursor-none flex justify-between items-start gap-4 rounded-none ${
                          isSelected
                            ? 'bg-brand-card border-brand-terracotta shadow-[0_0_15px_rgba(179,71,41,0.06)]'
                            : 'bg-brand-card/20 border-brand-border/50 hover:border-brand-fg/30'
                        } transition-theme`}
                      >
                        <div className="flex flex-col gap-1 select-none">
                          <span className={`text-[13px] font-bold uppercase tracking-wide font-sans ${isSelected ? 'text-brand-terracotta' : 'text-brand-fg'} transition-theme`}>
                            {service.name}
                          </span>
                          <span className="text-[12px] text-brand-fg/50 leading-relaxed font-sans font-light transition-theme">
                            {service.description}
                          </span>
                        </div>
                        <div
                          className={`w-3.5 h-3.5 border flex items-center justify-center flex-shrink-0 transition-colors rounded-none ${
                            isSelected ? 'border-brand-terracotta bg-brand-terracotta text-[#FAF8F5]' : 'border-brand-border/80'
                          } transition-theme`}
                        >
                          {isSelected && <Check size={8} />}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            )}

            {/* Step 2: City Selector Map */}
            {step === 2 && !isSubmitting && !isSuccess && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 15 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -15 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
              >
                {/* Hub Index List */}
                <div className="lg:col-span-5 flex flex-col gap-4">
                  <div>
                    <h3 className="font-display text-xl font-normal uppercase tracking-wider text-brand-fg mb-1 transition-theme">
                      Operational Hub
                    </h3>
                    <p className="text-xs text-brand-fg/50 font-sans font-light transition-theme">
                      UrbanRoof engineering cells deploy structural diagnosis equipment from 7 regional metros.
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    {cities.map((city) => {
                      const isSelected = selectedCity === city.id;
                      return (
                        <button
                          key={city.id}
                          onClick={() => setSelectedCity(city.id)}
                          className={`px-3 py-2.5 border text-[11px] font-bold uppercase tracking-widest text-left transition-all duration-300 cursor-none flex items-center justify-between rounded-none ${
                            isSelected
                              ? 'bg-brand-terracotta text-[#FAF8F5] border-brand-terracotta'
                              : 'bg-brand-card/30 border-brand-border/60 text-brand-fg/60 hover:border-brand-fg/30 hover:text-brand-fg'
                          } transition-theme`}
                        >
                          <span>{city.name}</span>
                          <MapPin size={9} className={isSelected ? 'text-[#FAF8F5]' : 'text-brand-terracotta'} />
                        </button>
                      );
                    })}
                  </div>

                  {/* Operational readout */}
                  {selectedCityDetails && (
                    <div className="border border-brand-border/60 bg-brand-card/30 p-4 font-sans text-[11px] text-brand-fg/60 leading-relaxed transition-theme">
                      <div className="text-[11.5px] font-bold text-brand-terracotta mb-2 uppercase transition-theme">Regional Statistics — {selectedCityDetails.name}</div>
                      <div className="flex flex-col gap-1.5">
                        <div>Active Surveyors: <span className="text-brand-fg font-bold transition-theme">{selectedCityDetails.activeEngineers}</span></div>
                        <div>Restorations Completed: <span className="text-brand-fg font-bold transition-theme">{selectedCityDetails.completedInspections.toLocaleString()}</span></div>
                      </div>
                    </div>
                  )}
                </div>

                {/* SVG Outline India Map */}
                <div className="lg:col-span-7 flex justify-center items-center relative min-h-[300px] border border-brand-border/40 p-4 bg-brand-card/10 transition-theme">
                  <svg
                    className="w-full h-full max-w-[270px] max-h-[300px] text-brand-terracotta/20 transition-theme"
                    viewBox="0 0 200 220"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    {/* India Outline contours */}
                    <path
                      d="M90 10 L100 15 L95 25 L102 38 L95 50 L92 52 L62 90 L60 98 L70 120 L76 126 L86 172 L88 178 L90 185 L98 165 L112 160 L115 138 L124 135 L128 118 L142 108 L152 92 L140 85 L145 78 L125 74 L110 52 L90 10 Z"
                      stroke="currentColor"
                      strokeWidth="0.8"
                      strokeDasharray="2 2"
                    />

                    {/* Coordinates nodes */}
                    {cities.map((city) => {
                      const isSelected = selectedCity === city.id;
                      return (
                        <g key={city.id} className="cursor-none" onClick={() => setSelectedCity(city.id)}>
                          {isSelected && (
                            <circle
                              cx={city.x}
                              cy={city.y}
                              r="6"
                              className="fill-brand-terracotta/10 stroke-brand-terracotta/40 animate-ping stroke-[0.5]"
                            />
                          )}
                          <circle
                            cx={city.x}
                            cy={city.y}
                            r={isSelected ? '3.5' : '2.5'}
                            className={`transition-all duration-300 ${
                              isSelected ? 'fill-brand-terracotta stroke-brand-bg stroke-2' : 'fill-brand-terracotta/40 stroke-brand-terracotta/10 stroke-[0.5]'
                            } transition-theme`}
                          />
                          {isSelected && (
                            <text
                              x={city.x + 7}
                              y={city.y + 3}
                              fill="var(--accent-terracotta)"
                              fontSize="6.5"
                              fontFamily="var(--font-outfit)"
                              fontWeight="bold"
                              className="pointer-events-none uppercase tracking-widest transition-theme"
                            >
                              {city.name}
                            </text>
                          )}
                        </g>
                      );
                    })}
                  </svg>
                </div>
              </motion.div>
            )}

            {/* Step 3: Contact & Description with Floating Labels */}
            {step === 3 && !isSubmitting && !isSuccess && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: 15 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -15 }}
                className="flex flex-col gap-6"
              >
                <div>
                  <h3 className="font-display text-xl font-normal uppercase tracking-wider text-brand-fg mb-1 transition-theme">
                    Schedule Engineering Inspection
                  </h3>
                  <p className="text-xs text-brand-fg/50 font-sans font-light transition-theme">
                    Provide structural record parameters for regional allocation.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                  {/* Name Input with Floating Label */}
                  <div className="relative border-b border-brand-border/60 focus-within:border-brand-terracotta transition-colors duration-300 py-1.5 flex flex-col justify-end min-h-[48px] transition-theme">
                    <input
                      type="text"
                      name="name"
                      id="form-name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder=" "
                      className="block w-full px-0 pt-4 pb-0.5 text-xs bg-transparent text-brand-fg outline-none border-none peer transition-theme"
                    />
                    <label
                      htmlFor="form-name"
                      className="absolute left-0 bottom-1.5 text-xs text-brand-fg/40 font-sans tracking-wide transition-all duration-300 pointer-events-none origin-[0]
                                 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0
                                 peer-focus:scale-75 peer-focus:-translate-y-4 peer-focus:text-brand-terracotta
                                 peer-[:not(:placeholder-shown)]:scale-75 peer-[:not(:placeholder-shown)]:-translate-y-4"
                    >
                      Full Name
                    </label>
                    {errors.name && <span className="absolute -bottom-4 left-0 text-[10px] font-sans text-brand-terracotta transition-theme">{errors.name}</span>}
                  </div>

                  {/* Phone Input with Floating Label */}
                  <div className="relative border-b border-brand-border/60 focus-within:border-brand-terracotta transition-colors duration-300 py-1.5 flex flex-col justify-end min-h-[48px] transition-theme">
                    <div className="relative flex items-end">
                      <span className="text-xs font-sans text-brand-fg/40 font-medium pb-0.5 mr-1 select-none transition-theme">+91</span>
                      <input
                        type="tel"
                        name="phone"
                        id="form-phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder=" "
                        className="block w-full px-0 pt-4 pb-0.5 text-xs bg-transparent text-brand-fg outline-none border-none peer transition-theme"
                      />
                      <label
                        htmlFor="form-phone"
                        className="absolute left-7 bottom-0.5 text-xs text-brand-fg/40 font-sans tracking-wide transition-all duration-300 pointer-events-none origin-[0]
                                   peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0
                                   peer-focus:scale-75 peer-focus:-translate-y-4 peer-focus:text-brand-terracotta
                                   peer-[:not(:placeholder-shown)]:scale-75 peer-[:not(:placeholder-shown)]:-translate-y-4"
                      >
                        10-Digit Contact Number
                      </label>
                    </div>
                    {errors.phone && <span className="absolute -bottom-4 left-0 text-[10px] font-sans text-brand-terracotta transition-theme">{errors.phone}</span>}
                  </div>

                  {/* Email Input with Floating Label */}
                  <div className="relative border-b border-brand-border/60 focus-within:border-brand-terracotta transition-colors duration-300 py-1.5 flex flex-col justify-end min-h-[48px] transition-theme">
                    <input
                      type="email"
                      name="email"
                      id="form-email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder=" "
                      className="block w-full px-0 pt-4 pb-0.5 text-xs bg-transparent text-brand-fg outline-none border-none peer transition-theme"
                    />
                    <label
                      htmlFor="form-email"
                      className="absolute left-0 bottom-1.5 text-xs text-brand-fg/40 font-sans tracking-wide transition-all duration-300 pointer-events-none origin-[0]
                                 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0
                                 peer-focus:scale-75 peer-focus:-translate-y-4 peer-focus:text-brand-terracotta
                                 peer-[:not(:placeholder-shown)]:scale-75 peer-[:not(:placeholder-shown)]:-translate-y-4"
                    >
                      Email Address
                    </label>
                    {errors.email && <span className="absolute -bottom-4 left-0 text-[10px] font-sans text-brand-terracotta transition-theme">{errors.email}</span>}
                  </div>

                  {/* Date Input */}
                  <div className="relative border-b border-brand-border/60 focus-within:border-brand-terracotta transition-colors duration-300 py-1.5 flex flex-col justify-end min-h-[48px] transition-theme">
                    <input
                      type="date"
                      name="date"
                      id="form-date"
                      value={formData.date}
                      onChange={handleInputChange}
                      className="block w-full px-0 pt-4 pb-0.5 text-xs bg-transparent text-brand-fg outline-none border-none uppercase transition-theme"
                    />
                    <label
                      htmlFor="form-date"
                      className="absolute left-0 top-0 text-[10.5px] uppercase tracking-widest font-sans font-bold text-brand-terracotta transition-theme"
                    >
                      Preferred Audit Date
                    </label>
                    {errors.date && <span className="absolute -bottom-4 left-0 text-[10px] font-sans text-brand-terracotta transition-theme">{errors.date}</span>}
                  </div>

                  {/* Symptoms Textarea */}
                  <div className="flex flex-col gap-1 md:col-span-2 relative mt-2">
                    <label className="text-[10.5px] uppercase tracking-widest font-sans text-brand-fg/40 mb-1 flex items-center gap-1.5 font-bold transition-theme">
                      <FileText size={10} className="text-brand-terracotta" /> Describe Structural Symptoms (Optional)
                    </label>
                    <textarea
                      name="symptoms"
                      value={formData.symptoms}
                      onChange={handleInputChange}
                      rows={2}
                      placeholder="e.g. Active terrace ceiling dampness, wet wall plaster peeling, concrete degradation..."
                      className="px-4 py-3 bg-brand-card/30 border border-brand-border/60 focus:border-brand-terracotta text-xs font-medium text-brand-fg outline-none transition-all duration-300 rounded-none resize-none transition-theme"
                    />
                  </div>
                </div>

                {/* Notice */}
                <div className="flex items-start gap-2.5 bg-brand-terracotta/5 border border-brand-terracotta/25 p-3.5 text-[11.5px] text-brand-fg/70 font-sans leading-relaxed transition-theme">
                  <ShieldAlert size={14} className="text-brand-terracotta flex-shrink-0 mt-0.5" />
                  <span className="transition-theme">
                    <strong>Why we charge for audits:</strong> A paid audit guarantees that a qualified civil engineer performs NDT testing and writes an authorized structural report. General contractor proposals are free, but they lack standard structural diagnostics.
                  </span>
                </div>
              </motion.div>
            )}

          </AnimatePresence>
        </div>

        {/* Footer Navigation Buttons */}
        {!isSubmitting && !isSuccess && (
          <div className="flex justify-between items-center border-t border-brand-border/40 pt-5 mt-4 relative z-10 transition-theme">
            {step > 1 ? (
              <button
                onClick={() => setStep((s) => s - 1)}
                className="px-5 py-2.5 border border-brand-border hover:border-brand-fg text-brand-fg/70 hover:text-brand-fg text-[11px] font-bold uppercase tracking-widest transition-colors flex items-center gap-2 cursor-none rounded-none transition-theme"
              >
                <ArrowLeft size={10} /> Back
              </button>
            ) : (
              <div />
            )}

            {step < 3 ? (
              <button
                onClick={() => {
                  if (step === 1 && selectedServices.length === 0) {
                    alert('Please select at least one inspection focus before proceeding.');
                    return;
                  }
                  setStep((s) => s + 1);
                }}
                className="px-5 py-2.5 bg-brand-terracotta text-[#FAF8F5] text-[11px] font-bold uppercase tracking-widest hover:bg-transparent hover:text-brand-terracotta border border-brand-terracotta transition-all duration-300 flex items-center gap-2 cursor-none rounded-none shadow-sm"
              >
                Continue <ArrowRight size={10} />
              </button>
            ) : (
              <button
                onClick={executeSubmission}
                className="px-6 py-2.5 bg-brand-terracotta text-[#FAF8F5] text-[11px] font-bold uppercase tracking-widest hover:bg-transparent hover:text-brand-terracotta border border-brand-terracotta transition-all duration-300 flex items-center gap-2 cursor-none rounded-none shadow-sm"
              >
                Request Audit Slot <Check size={10} />
              </button>
            )}
          </div>
        )}

      </motion.div>
    </div>
  );
}
