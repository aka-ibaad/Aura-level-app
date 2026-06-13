'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useMutation } from '@tanstack/react-query';
import { toast } from 'sonner';
import {
  Scissors,
  Clock,
  Star,
  ArrowRight,
  Sparkles,
  MapPin,
  Phone,
  MessageCircle,
  ExternalLink,
  ShieldCheck,
  Heart,
  X,
  CalendarDays,
  Loader2,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Sparkle,
  Info,
  Calendar,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

// --- Type Aliases to bypass React 19 / Framer Motion type conflicts ---
const MotionDiv = motion.div as any;
const AnimatePresenceElement = AnimatePresence as any;

// --- Custom Components based on Warm Luxury Design System ---

const OutlinePill = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => (
  <div
    className={cn(
      'bg-[#FAF9F5]/80 border border-[#E9E4D5] rounded-full px-3.5 py-1 text-xs font-medium text-[#6B6661] inline-flex items-center gap-1.5 shadow-xs backdrop-blur-xs',
      className
    )}
  >
    {children}
  </div>
);

const SoftActionPill = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => (
  <div
    className={cn(
      'bg-[#F5F2EA] text-[#A38446] border border-[#E9E4D5]/60 rounded-full px-3.5 py-1.5 text-xs font-semibold inline-flex items-center gap-1.5 shadow-2xs',
      className
    )}
  >
    {children}
  </div>
);

const StatusPill = ({
  label,
  status = 'success',
  className,
}: {
  label: string;
  status?: 'success' | 'warning';
  className?: string;
}) => (
  <div
    className={cn(
      'bg-[#FAF9F5] border border-[#E9E4D5] rounded-full px-3 py-1.5 text-xs text-[#5C5651] font-medium inline-flex items-center gap-2 shadow-2xs',
      className
    )}
  >
    <div
      className={cn(
        'w-1.5 h-1.5 rounded-full animate-pulse',
        status === 'success' ? 'bg-[#A38446]' : 'bg-[#D4AF37]'
      )}
    />
    {label}
  </div>
);

const CircularRing = ({ percentage, label }: { percentage: number; label: string }) => {
  const radius = 16;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  return (
    <div className="flex flex-col items-center gap-1.5">
      <div className="relative w-11 h-11 flex items-center justify-center bg-white rounded-full shadow-2xs border border-[#F3EFE4]">
        <svg className="w-9 h-9 transform -rotate-90">
          <circle cx="18" cy="18" r={radius} stroke="#F5F2EA" strokeWidth="2.5" fill="transparent" />
          <circle
            cx="18"
            cy="18"
            r={radius}
            stroke="#A38446"
            strokeWidth="2.5"
            fill="transparent"
            strokeDasharray={circumference}
            style={{ strokeDashoffset }}
            strokeLinecap="round"
          />
        </svg>
        <span className="absolute text-[9px] font-bold text-[#1C1917]">{percentage}%</span>
      </div>
      <span className="text-[9px] font-semibold text-[#8F8A82] uppercase tracking-widest">
        {label}
      </span>
    </div>
  );
};

const HyphenList = ({ items }: { items: string[] }) => (
  <ul className="space-y-2 mt-4">
    {items.map((item, _idx) => (
      <li key={_idx} className="text-sm text-[#5C5651] py-0.5 flex items-start">
        <span className="text-[#A38446] mr-2.5 font-bold">✓</span>
        {item}
      </li>
    ))}
  </ul>
);

// --- Gallery Data ---
const galleryItems = [
  {
    url: 'https://raw.createusercontent.com/1a7d0886-b162-426a-904b-08e3e2644fcd/',
    label: 'Balayage Colouring',
    tag: 'Colour',
  },
  {
    url: 'https://raw.createusercontent.com/e57988f6-a66e-4d19-aab3-ca1e4c74bc5d/',
    label: 'Precision Cut',
    tag: 'Cut',
  },
  {
    url: 'https://raw.createusercontent.com/8a334c5f-d92f-4f9b-8e3a-bc79d3bd928a/',
    label: 'Premium Extensions',
    tag: 'Extensions',
  },
  {
    url: 'https://raw.createusercontent.com/6b60e4f5-a4ab-478c-a101-404347de4473/',
    label: 'Bold Colour',
    tag: 'Colour',
  },
  {
    url: 'https://raw.createusercontent.com/38ef873b-c4dc-44cc-afbb-4ba5780986ad/',
    label: 'Platinum Blonde',
    tag: 'Colour',
  },
  {
    url: 'https://raw.createusercontent.com/9699e3dc-cee5-45a9-b38f-0d7a76db9824/',
    label: 'Textured Curls',
    tag: 'Style',
  },
];

// --- Reviews Data ---
const clientReviews = [
  {
    quote: "Bilal is hands down the best hairstylist in London! The precision of his layering is structural artistry.",
    name: "Eleanor Vance",
    location: "Mayfair, London",
    rating: 5,
    tag: "Signature Cut"
  },
  {
    quote: "The chromatic balayage is stunning. It has been 3 months and the molecular pigment is still rich and vibrant.",
    name: "Dr. Clara Sterling",
    location: "Kensington, London",
    rating: 5,
    tag: "Chromatic Colour"
  },
  {
    quote: "Sensational experience at the Grosvenor House. The extension integration is completely seamless and natural.",
    name: "Victoria Montgomery",
    location: "Belgravia, London",
    rating: 5,
    tag: "Premium Extensions"
  },
  {
    quote: "Technical standard at its highest. Detailed hair assessment and absolute luxury. Highly recommended.",
    name: "Alexander Mercer",
    location: "Chelsea, London",
    rating: 5,
    tag: "Precision Cut"
  }
];

// --- Stylists Data ---
const stylistsData = {
  bilal: {
    id: 'bilal',
    name: 'Bilal',
    title: 'Creative Director',
    specialty: 'Precision Cuts & Structural Layering',
    serviceType: 'Precision Cut',
    rating: 5,
    slots: '3 slots remaining',
    nextTime: '11:30 Available',
    quote: 'Every design is mapping. We outline structures to augment your natural silhouette.',
    initials: 'B',
    color: '#A38446'
  },
  elena: {
    id: 'elena',
    name: 'Elena',
    title: 'Master Colourist',
    specialty: 'Molecular Pigments & Balayage',
    serviceType: 'Balayage & Highlights',
    rating: 5,
    slots: '2 slots remaining',
    nextTime: '14:30 Available',
    quote: 'Color is a molecular chemistry. We formulate pigment codes to optimize tone longevity.',
    initials: 'E',
    color: '#D4AF37'
  },
  marcus: {
    id: 'marcus',
    name: 'Marcus',
    title: 'Texture & Extension Expert',
    specialty: 'Premium Extensions & Density Tuning',
    serviceType: 'Premium Extensions',
    rating: 5,
    slots: '1 slot remaining',
    nextTime: '16:30 Available',
    quote: 'Density optimization is engineering. We integrate ethical micro-bonds for volume.',
    initials: 'M',
    color: '#8F7540'
  }
};

// --- Page Component ---

export default function SalonPage() {
  const [activeTab, setActiveTab] = useState('cuts');
  const [scrolled, setScrolled] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [activeGalleryFilter, setActiveGalleryFilter] = useState('All');
  const [bookingSuccess, setBookingSuccess] = useState(false);
  const [selectedStylistId, setSelectedStylistId] = useState<keyof typeof stylistsData>('bilal');
  
  // Style Advisor States
  const [advisorStep, setAdvisorStep] = useState(0);
  const [advisorAnswers, setAdvisorAnswers] = useState({
    length: '',
    texture: '',
    goal: ''
  });
  const [advisorRecommendation, setAdvisorRecommendation] = useState<any>(null);

  // Testimonial Carousel State
  const [reviewIndex, setReviewIndex] = useState(0);

  // Custom Calendar States
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedCalendarDate, setSelectedCalendarDate] = useState<Date | null>(null);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    preferred_date: '',
    preferred_time: '',
    message: '',
    stylist: 'bilal',
  });

  const handleSelectStylistForBooking = (id: keyof typeof stylistsData) => {
    const s = stylistsData[id];
    setFormData((prev) => ({
      ...prev,
      stylist: id,
      service: s.serviceType,
    }));
    toast.success(`Selected ${s.name} (${s.title}) and prefilled service!`);
    const bookingSection = document.getElementById('booking');
    if (bookingSection) {
      bookingSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Handle scroll logic
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lightbox keyboard navigation
  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight')
        setLightboxIndex((i) => (i === null ? null : (i + 1) % galleryItems.length));
      if (e.key === 'ArrowLeft')
        setLightboxIndex((i) =>
          i === null ? null : (i - 1 + galleryItems.length) % galleryItems.length
        );
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxIndex]);

  // Testimonials Auto-rotate
  useEffect(() => {
    const interval = setInterval(() => {
      setReviewIndex((prev) => (prev + 1) % clientReviews.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  const galleryFilters = ['All', 'Cut', 'Colour', 'Extensions', 'Style'];
  const filteredGallery =
    activeGalleryFilter === 'All'
      ? galleryItems
      : galleryItems.filter((item) => item.tag === activeGalleryFilter);

  // Mutation for booking request
  const bookingMutation = useMutation({
    mutationFn: async (data: typeof formData) => {
      const res = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || 'Booking failed');
      }
      return res.json();
    },
    onSuccess: () => {
      setBookingSuccess(true);
      toast.success('Booking request confirmed! Bilal will verify and contact you shortly.');
    },
    onError: (err: Error) => {
      toast.error(err.message || 'Something went wrong. Please try again.');
    },
  });

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.preferred_date || !formData.preferred_time) {
      toast.error('Please select an appointment date and time from the calendar.');
      return;
    }
    bookingMutation.mutate(formData);
  };

  const handleResetBooking = () => {
    setBookingSuccess(false);
    setSelectedCalendarDate(null);
    setFormData({
      name: '',
      email: '',
      phone: '',
      service: '',
      preferred_date: '',
      preferred_time: '',
      message: '',
      stylist: 'bilal',
    });
  };

  // Diagnostic Style Advisor Logic
  const handleAdvisorSelect = (key: 'length' | 'texture' | 'goal', value: string) => {
    const nextAnswers = { ...advisorAnswers, [key]: value };
    setAdvisorAnswers(nextAnswers);

    if (advisorStep < 2) {
      setAdvisorStep(advisorStep + 1);
    } else {
      // Calculate recommendation based on selections
      let service = 'Precision Cut';
      let title = 'JW Marriott Signature Cut';
      let price = '£120 - £180';
      let description = 'A structural, layered haircut engineered by Bilal, tailored to match your face architecture and hair density.';
      let features = ['Digital structural mapping', 'Deep organic wash', 'Custom layering', 'Styling maintenance guide'];

      if (nextAnswers.goal === 'colour') {
        service = 'Balayage & Highlights';
        title = 'Chromatic Balayage & Colour Infusion';
        price = '£240 - £350';
        description = 'An expert colour restoration and pigment styling, infusing bond-building complexes to optimize tone longevity.';
        features = ['Custom chromatic matching', 'UV-protection seal', 'Bond-building hydration treatment', 'Blow-out styling'];
      } else if (nextAnswers.goal === 'extensions') {
        service = 'Premium Extensions';
        title = 'Gold-Standard Extension Integration';
        price = 'Consultation Required';
        description = 'Ethically sourced, high-density hair extensions applied using safe micro-bond technology for dramatic volume.';
        features = ['Ethical source verification', 'Micro-bond application technology', 'Seamless density blending', 'Safe-cycle removal plan'];
      } else if (nextAnswers.goal === 'style' && nextAnswers.length === 'long') {
        service = 'Consultation';
        title = 'Mayfair Signature VIP Styling';
        price = '£90 - £140';
        description = 'Luxurious styling session with texture management, tailored specifically to maintain long hair vibrancy.';
        features = ['Organic conditioning treatment', 'Advanced hot-tool styling', 'Longevity anti-frizz coating', 'Personalized maintenance protocol'];
      }

      setAdvisorRecommendation({ service, title, price, description, features });
      setAdvisorStep(3); // Result step
    }
  };

  const applyAdvisorRecommendation = () => {
    if (!advisorRecommendation) return;

    setFormData((prev) => ({
      ...prev,
      service: advisorRecommendation.service,
      message: `[Style Advisor Recommendation] Selected: ${advisorRecommendation.title}. Options chosen: Length: ${advisorAnswers.length}, Texture: ${advisorAnswers.texture}, Goal: ${advisorAnswers.goal}.`
    }));

    toast.success(`Applied "${advisorRecommendation.title}" recommendation to booking form!`);
    
    // Smooth scroll to booking
    const bookingSection = document.getElementById('booking');
    if (bookingSection) {
      bookingSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const resetAdvisor = () => {
    setAdvisorStep(0);
    setAdvisorAnswers({ length: '', texture: '', goal: '' });
    setAdvisorRecommendation(null);
  };

  // Custom Calendar Builder
  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    return new Date(year, month + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    return new Date(year, month, 1).getDay(); // 0 is Sunday, 1 is Monday...
  };

  const handleDateSelect = (day: number) => {
    const date = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day);
    const today = new Date();
    today.setHours(0,0,0,0);
    
    if (date < today) return; // Disable past dates

    setSelectedCalendarDate(date);
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const dayStr = String(day).padStart(2, '0');
    setFormData((prev) => ({ ...prev, preferred_date: `${year}-${month}-${dayStr}` }));
  };

  const changeMonth = (offset: number) => {
    const newMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth() + offset, 1);
    const today = new Date();
    // Don't navigate before current month
    if (newMonth.getFullYear() === today.getFullYear() && newMonth.getMonth() < today.getMonth() && offset < 0) {
      return;
    }
    setCurrentMonth(newMonth);
  };

  const renderCalendarDays = () => {
    const daysInMonth = getDaysInMonth(currentMonth);
    const firstDay = getFirstDayOfMonth(currentMonth);
    const days = [];
    const today = new Date();
    today.setHours(0,0,0,0);

    // Grid placeholders for empty days before the first of month
    for (let i = 0; i < firstDay; i++) {
      days.push(<div key={`empty-${i}`} className="h-10 w-full" />);
    }

    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day);
      const isPast = date < today;
      const isSelected = selectedCalendarDate?.getDate() === day && 
                         selectedCalendarDate?.getMonth() === currentMonth.getMonth() &&
                         selectedCalendarDate?.getFullYear() === currentMonth.getFullYear();

      days.push(
        <button
          key={`day-${day}`}
          type="button"
          disabled={isPast}
          onClick={() => handleDateSelect(day)}
          className={cn(
            'h-10 w-full rounded-md text-xs font-semibold transition-all relative flex items-center justify-center cursor-pointer',
            isPast && 'text-stone-300 cursor-not-allowed bg-transparent',
            !isPast && !isSelected && 'text-[#3E3A36] hover:bg-[#F5F2EA] hover:text-[#A38446] bg-[#FAF9F5]',
            isSelected && 'bg-[#A38446] text-white shadow-md'
          )}
        >
          {day}
          {day === today.getDate() && 
           currentMonth.getMonth() === today.getMonth() && 
           currentMonth.getFullYear() === today.getFullYear() && (
            <div className={cn("absolute bottom-1 w-1 h-1 rounded-full", isSelected ? "bg-white" : "bg-[#A38446]")} />
          )}
        </button>
      );
    }

    return days;
  };

  const tabs = [
    { id: 'cuts', label: 'Precision Cuts' },
    { id: 'color', label: 'Expert Colouring' },
    { id: 'extensions', label: 'Premium Extensions' },
  ];

  const serviceContent: Record<string, any> = {
    cuts: {
      title: 'Precision Mayfair Cut',
      description:
        'Advanced structural styling by Bilal and team, tailored to individual style goals and hair architecture.',
      price: 'From £120',
      features: [
        'Digital structural assessment',
        'Modern layering techniques',
        'Custom silhouette mapping',
        'Expert maintenance protocol',
      ],
    },
    color: {
      title: 'Chromatic Mastery',
      description:
        'High-end colouring services utilizing bond-building complexes for flawless, long-lasting vibrancy.',
      price: 'From £240',
      features: [
        'Balayage & custom highlights',
        'Molecular pigment infusion',
        'UV resistance coating',
        'Chromatic health assessment',
      ],
    },
    extensions: {
      title: 'Extension Engineering',
      description:
        'Supply and application of high-quality hair extensions designed for seamless integration and volume.',
      price: 'Consultation Required',
      features: [
        'Premium ethically sourced hair',
        'Micro-bond application technology',
        'Length & density optimization',
        'Safe-cycling removal process',
      ],
    },
  };

  const timeSlots = [
    '09:30', '10:30', '11:30', '12:30', '13:30',
    '14:30', '15:30', '16:30', '17:30', '18:30', '19:30'
  ];

  return (
    <div className="min-h-screen animated-gradient-bg font-inter selection:bg-[#F5F2EA] selection:text-[#A38446] text-[#3E3A36] overflow-x-hidden relative">
      
      {/* Decorative Glowing Ambience Blobs */}
      <div className="absolute top-20 right-[-10%] w-[550px] h-[550px] rounded-full bg-[radial-gradient(circle,rgba(212,175,55,0.09),transparent_70%)] pointer-events-none -z-10 animate-blob-1" />
      <div className="absolute top-[35%] left-[-15%] w-[650px] h-[650px] rounded-full bg-[radial-gradient(circle,rgba(163,132,70,0.08),transparent_70%)] pointer-events-none -z-10 animate-blob-2" />
      <div className="absolute bottom-[15%] right-[-10%] w-[600px] h-[600px] rounded-full bg-[radial-gradient(circle,rgba(212,175,55,0.09),transparent_70%)] pointer-events-none -z-10 animate-blob-3" />

      {/* Navbar */}
      <nav
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b',
          scrolled
            ? 'bg-[#FAF9F5]/90 backdrop-blur-md border-[#E9E4D5] py-3 shadow-xs'
            : 'bg-transparent border-transparent py-6'
        )}
      >
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-[#A38446] rounded-md flex items-center justify-center shadow-xs">
              <span className="text-white text-xs font-bold tracking-wider">4K</span>
            </div>
            <span className="text-base font-bold text-[#1C1917] tracking-wider uppercase">
              Hair Studio London
            </span>
          </div>

          <div className="hidden md:flex items-center gap-8">
            {['Services', 'Advisor', 'Gallery', 'Booking'].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-xs font-bold text-[#6B6661] hover:text-[#A38446] tracking-widest uppercase transition-colors"
              >
                {item}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              className="hidden sm:flex text-[#6B6661] hover:text-[#A38446] hover:bg-[#F5F2EA] gap-2 text-xs font-bold uppercase tracking-wider"
              asChild
            >
              <a href="https://wa.me/447888010133" target="_blank" rel="noopener noreferrer">
                <MessageCircle className="w-4 h-4 text-[#A38446]" />
                WhatsApp
              </a>
            </Button>
            <Button
              className="bg-[#A38446] hover:bg-[#8F7540] text-white rounded-md px-5 h-9 text-xs font-bold uppercase tracking-wider shadow-xs transition-all duration-300 active:scale-95"
              asChild
            >
              <a href="#booking">Book Session</a>
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative hero-bg-overlay pt-36 pb-20 md:pt-48 md:pb-36 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7">
              <MotionDiv
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
              >
                <div className="flex flex-wrap gap-2.5 mb-6">
                  <SoftActionPill>
                    <Star className="w-3.5 h-3.5 fill-[#A38446] text-[#A38446]" />
                    4.9/5 Luxury Rating
                  </SoftActionPill>
                  <OutlinePill>
                    <Sparkle className="w-3.5 h-3.5 text-[#A38446]" />
                    JW Marriott Grosvenor House
                  </OutlinePill>
                </div>

                <h1 className="text-4xl md:text-6xl font-bold text-[#1C1917] tracking-tight leading-[1.1] mb-6">
                  Flawless Hair Design.<br />
                  <span className="text-[#A38446] font-normal italic font-serif">Mayfair's Technical Standard.</span>
                </h1>

                <p className="text-base text-[#6B6661] max-w-xl mb-10 leading-relaxed">
                  Premium styling, scientific pigment formulations, and an engineering approach to thickness and design. Experience elite hairdressing under Bilal at Floor 0, JW Marriott Grosvenor House.
                </p>

                <div className="flex flex-wrap gap-4">
                  <Button
                    size="lg"
                    className="bg-[#A38446] hover:bg-[#8F7540] text-white rounded-md px-8 h-12 text-xs font-bold uppercase tracking-widest shadow-md transition-all active:scale-98"
                    asChild
                  >
                    <a href="#booking">
                      Initialize Booking
                      <ArrowRight className="ml-2 w-4 h-4" />
                    </a>
                  </Button>
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-[#E9E4D5] hover:bg-[#F5F2EA] rounded-md px-8 h-12 text-xs font-bold uppercase tracking-widest text-[#5C5651] transition-all"
                    asChild
                  >
                    <a href="#advisor">Analyze My Style</a>
                  </Button>
                </div>
              </MotionDiv>
            </div>

            {/* Visual interactive widget in hero: Stylist Selector & Status */}
            <div className="lg:col-span-5 relative">
              <MotionDiv
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.7, delay: 0.2 }}
                className="bg-white border border-[#E9E4D5] rounded-2xl p-6 shadow-lg max-w-sm mx-auto relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 bg-[#A38446] text-white px-3 py-1 text-[9px] font-bold uppercase tracking-wider rounded-bl-lg">
                  Live Scheduler
                </div>
                
                <h3 className="text-sm font-bold text-[#1C1917] uppercase tracking-wider mb-4 flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[#A38446]" />
                  Stylist Roster
                </h3>

                {/* Stylist Selector Tabs */}
                <div className="grid grid-cols-3 gap-2 mb-5">
                  {(Object.keys(stylistsData) as Array<keyof typeof stylistsData>).map((key) => {
                    const s = stylistsData[key];
                    const isSelected = selectedStylistId === key;
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => setSelectedStylistId(key)}
                        className={cn(
                          'py-2 px-1 rounded-xl border transition-all text-center flex flex-col items-center gap-1.5 cursor-pointer shadow-3xs',
                          isSelected
                            ? 'border-[#A38446] bg-[#FAF9F5] text-[#A38446]'
                            : 'border-[#E9E4D5] bg-white text-[#6B6661] hover:border-[#A38446] hover:bg-[#FAF9F5]/50'
                        )}
                      >
                        <div
                          className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white shadow-2xs"
                          style={{ backgroundColor: s.color }}
                        >
                          {s.initials}
                        </div>
                        <span className="text-[10px] font-bold tracking-wide">{s.name}</span>
                      </button>
                    );
                  })}
                </div>

                <AnimatePresenceElement mode="wait">
                  <MotionDiv
                    key={selectedStylistId}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-4"
                  >
                    <div className="space-y-2.5">
                      <div className="flex justify-between items-center pb-2 border-b border-[#FAF9F5]">
                        <span className="text-xs font-medium text-[#6B6661]">Role</span>
                        <span className="text-xs font-bold text-[#1C1917]">{stylistsData[selectedStylistId].title}</span>
                      </div>
                      <div className="flex justify-between items-center pb-2 border-b border-[#FAF9F5]">
                        <span className="text-xs font-medium text-[#6B6661]">Specialty</span>
                        <span className="text-xs font-bold text-[#A38446] text-right max-w-[180px] truncate">
                          {stylistsData[selectedStylistId].specialty}
                        </span>
                      </div>
                      <div className="flex justify-between items-center pb-2 border-b border-[#FAF9F5]">
                        <span className="text-xs font-medium text-[#6B6661]">Availability</span>
                        <span className="text-xs font-semibold text-stone-700">
                          {stylistsData[selectedStylistId].slots}
                        </span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-xs font-medium text-[#6B6661]">Next Session</span>
                        <span className="text-xs font-bold text-white bg-[#A38446] px-2 py-0.5 rounded">
                          {stylistsData[selectedStylistId].nextTime}
                        </span>
                      </div>
                    </div>

                    <div className="bg-[#FAF9F5] border border-[#E9E4D5] rounded-xl p-3 text-center">
                      <p className="text-[11px] text-[#6B6661] italic leading-relaxed">
                        "{stylistsData[selectedStylistId].quote}"
                      </p>
                    </div>

                    <Button
                      type="button"
                      onClick={() => handleSelectStylistForBooking(selectedStylistId)}
                      className="w-full bg-[#A38446] hover:bg-[#8F7540] text-white text-xs font-bold uppercase tracking-wider h-10 rounded-xl mt-2 shadow-xs transition-all active:scale-98"
                    >
                      Book with {stylistsData[selectedStylistId].name}
                    </Button>
                  </MotionDiv>
                </AnimatePresenceElement>
              </MotionDiv>
            </div>
          </div>
        </div>
      </section>

      {/* Status Bar */}
      <section className="border-y border-[#E9E4D5] bg-white shadow-2xs">
        <div className="max-w-7xl mx-auto px-6 py-5 flex flex-wrap justify-between items-center gap-6">
          <div className="flex items-center gap-4">
            <StatusPill label="Stylist Node: Bilal & Team" status="success" />
            <StatusPill label="Closes 20:30" status="success" />
          </div>
          
          <div className="flex items-center gap-8">
            <CircularRing percentage={100} label="Authentic Hair" />
            <CircularRing percentage={98} label="Structural Precision" />
            <div className="h-8 w-px bg-[#E9E4D5] hidden sm:block" />
            <div className="hidden sm:flex flex-col">
              <span className="text-[10px] font-bold text-[#1C1917] tracking-wider">LOCATION NODE</span>
              <span className="text-[11px] text-[#6B6661] mt-0.5">Floor 0 · Park St, London</span>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-12 text-center max-w-xl mx-auto">
            <span className="text-[10px] font-bold text-[#A38446] tracking-widest uppercase block mb-2">Technical Standards</span>
            <h2 className="text-3xl font-bold text-[#1C1917] tracking-tight">
              Styling Protocols
            </h2>
            <p className="text-sm text-[#6B6661] mt-2">
              Bespoke formulations and cutting methodologies developed for Mayfair's demanding standards.
            </p>
          </div>

          <div className="flex justify-center border-b border-[#E9E4D5] mb-12 overflow-x-auto scrollbar-hide">
            <div className="flex gap-4">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    'px-6 pb-4 text-xs font-bold tracking-widest uppercase transition-all relative min-w-fit cursor-pointer',
                    activeTab === tab.id
                      ? 'text-[#A38446]'
                      : 'text-[#8F8A82] hover:text-[#5C5651]'
                  )}
                >
                  {tab.label}
                  {activeTab === tab.id && (
                    <MotionDiv
                      layoutId="activeTabUnderline"
                      className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#A38446]"
                    />
                  )}
                </button>
              ))}
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-stretch">
            <MotionDiv
              key={activeTab}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="bg-[#FAF9F5] rounded-2xl border border-[#E9E4D5] p-8 shadow-xs flex flex-col justify-between"
            >
              <div>
                <div className="flex justify-between items-start mb-6 gap-4">
                  <div>
                    <h3 className="text-xl font-bold text-[#1C1917] mb-2">
                      {serviceContent[activeTab].title}
                    </h3>
                    <p className="text-[#6B6661] text-sm leading-relaxed">
                      {serviceContent[activeTab].description}
                    </p>
                  </div>
                  <div className="text-[10px] font-bold text-[#A38446] bg-[#F5F2EA] px-3 py-1.5 rounded-md border border-[#E9E4D5]/80 shrink-0 uppercase tracking-wider">
                    {serviceContent[activeTab].price}
                  </div>
                </div>

                <div className="h-px bg-[#E9E4D5]/60 w-full mb-6" />

                <div>
                  <span className="text-[10px] font-bold text-[#8F8A82] uppercase tracking-widest block mb-3">
                    Service Inclusions
                  </span>
                  <HyphenList items={serviceContent[activeTab].features} />
                </div>
              </div>

              <Button
                className="w-full mt-10 bg-[#A38446] hover:bg-[#8F7540] text-white border-none rounded-md font-bold text-xs uppercase tracking-wider h-11 transition-all"
                asChild
              >
                <a href="#booking">Initialize Booking Request</a>
              </Button>
            </MotionDiv>

            {/* Testimonials Carousel inside Services (Very Interactive!) */}
            <div className="bg-[#FAF9F5] border border-[#E9E4D5] rounded-2xl p-8 flex flex-col justify-between relative overflow-hidden shadow-xs">
              
              <div className="flex justify-between items-center mb-6">
                <span className="text-[10px] font-bold text-[#8F8A82] uppercase tracking-widest">
                  Verified Testimonials
                </span>
                <div className="flex gap-1.5">
                  <button
                    onClick={() => setReviewIndex((i) => (i - 1 + clientReviews.length) % clientReviews.length)}
                    className="w-7 h-7 rounded-full bg-white border border-[#E9E4D5] flex items-center justify-center text-[#6B6661] hover:text-[#A38446] hover:bg-[#FAF9F5] transition-all cursor-pointer shadow-2xs"
                  >
                    <ChevronLeft className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => setReviewIndex((i) => (i + 1) % clientReviews.length)}
                    className="w-7 h-7 rounded-full bg-white border border-[#E9E4D5] flex items-center justify-center text-[#6B6661] hover:text-[#A38446] hover:bg-[#FAF9F5] transition-all cursor-pointer shadow-2xs"
                  >
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className="h-44 flex items-center justify-center">
                <AnimatePresenceElement mode="wait">
                  <MotionDiv
                    key={reviewIndex}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                    className="text-center flex flex-col items-center"
                  >
                    <div className="flex gap-0.5 mb-4">
                      {Array.from({ length: clientReviews[reviewIndex].rating }).map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-[#D4AF37] text-[#D4AF37]" />
                      ))}
                    </div>
                    <p className="text-base font-medium font-serif italic text-[#1C1917] leading-relaxed max-w-md">
                      "{clientReviews[reviewIndex].quote}"
                    </p>
                    
                    <span className="text-[10px] font-bold text-[#A38446] uppercase tracking-widest block mt-4 bg-[#F5F2EA] px-2 py-0.5 rounded border border-[#E9E4D5]/40">
                      {clientReviews[reviewIndex].tag}
                    </span>
                  </MotionDiv>
                </AnimatePresenceElement>
              </div>

              <div className="border-t border-[#E9E4D5]/60 pt-4 flex justify-between items-center mt-6">
                <div>
                  <span className="text-xs font-bold text-[#1C1917] block">
                    {clientReviews[reviewIndex].name}
                  </span>
                  <span className="text-[10px] text-[#8F8A82]">
                    {clientReviews[reviewIndex].location}
                  </span>
                </div>
                <div className="flex gap-1">
                  {clientReviews.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setReviewIndex(i)}
                      className={cn(
                        "w-1.5 h-1.5 rounded-full transition-all cursor-pointer",
                        i === reviewIndex ? "bg-[#A38446] w-3" : "bg-[#E9E4D5]"
                      )}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== INTERACTIVE STYLE ADVISOR (DIAGNOSTIC TOOL) ===== */}
      <section id="advisor" className="py-24 bg-[#FAF9F5] border-t border-[#E9E4D5]">
        <div className="max-w-4xl mx-auto px-6">
          
          <div className="mb-12 text-center">
            <span className="text-[10px] font-bold text-[#A38446] tracking-widest uppercase block mb-2">Artistry & Assessment</span>
            <h2 className="text-3xl font-bold text-[#1C1917] tracking-tight">
              Interactive Style Advisor
            </h2>
            <p className="text-sm text-[#6B6661] mt-2">
              Answer 3 brief technical questions to identify your perfect salon protocol.
            </p>
          </div>

          <div className="bg-white border border-[#E9E4D5] rounded-2xl p-8 shadow-md relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-1 bg-[#F5F2EA]">
              <div 
                className="h-full bg-[#A38446] transition-all duration-500" 
                style={{ width: `${(advisorStep / 3) * 100}%` }}
              />
            </div>

            <AnimatePresenceElement mode="wait">
              {advisorStep === 0 && (
                <MotionDiv
                  key="step-0"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <h3 className="text-base font-bold text-[#1C1917] uppercase tracking-wider text-center">
                    Step 1: What is your current hair length?
                  </h3>
                  <div className="grid sm:grid-cols-3 gap-4">
                    {[
                      { id: 'short', label: 'Short', desc: 'Pixie, bob, above shoulders' },
                      { id: 'medium', label: 'Medium', desc: 'Shoulder-length to collarbone' },
                      { id: 'long', label: 'Long', desc: 'Below collarbone / long layers' }
                    ].map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => handleAdvisorSelect('length', item.id)}
                        className="p-5 rounded-xl border border-[#E9E4D5] bg-[#FAF9F5] text-center hover:border-[#A38446] hover:bg-white transition-all cursor-pointer group shadow-2xs active:scale-98"
                      >
                        <span className="font-bold text-sm text-[#1C1917] block mb-1 group-hover:text-[#A38446]">
                          {item.label}
                        </span>
                        <span className="text-[11px] text-[#8F8A82]">
                          {item.desc}
                        </span>
                      </button>
                    ))}
                  </div>
                </MotionDiv>
              )}

              {advisorStep === 1 && (
                <MotionDiv
                  key="step-1"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <div className="flex items-center justify-between">
                    <button 
                      type="button"
                      onClick={() => setAdvisorStep(0)} 
                      className="text-xs font-semibold text-[#8F8A82] hover:text-[#A38446] flex items-center gap-1 cursor-pointer"
                    >
                      ← Back
                    </button>
                    <span className="text-[10px] text-[#8F8A82] font-mono">Progress: 33%</span>
                  </div>
                  <h3 className="text-base font-bold text-[#1C1917] uppercase tracking-wider text-center">
                    Step 2: What is your natural hair texture?
                  </h3>
                  <div className="grid sm:grid-cols-4 gap-4">
                    {[
                      { id: 'straight', label: 'Straight', desc: 'No wave, fine/coarse' },
                      { id: 'wavy', label: 'Wavy', desc: 'Loose S-shape waves' },
                      { id: 'curly', label: 'Curly', desc: 'Defined ringlets' },
                      { id: 'coily', label: 'Coily', desc: 'Tight coils / afro texture' }
                    ].map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => handleAdvisorSelect('texture', item.id)}
                        className="p-4 rounded-xl border border-[#E9E4D5] bg-[#FAF9F5] text-center hover:border-[#A38446] hover:bg-white transition-all cursor-pointer group shadow-2xs active:scale-98"
                      >
                        <span className="font-bold text-sm text-[#1C1917] block mb-1 group-hover:text-[#A38446]">
                          {item.label}
                        </span>
                        <span className="text-[10px] text-[#8F8A82]">
                          {item.desc}
                        </span>
                      </button>
                    ))}
                  </div>
                </MotionDiv>
              )}

              {advisorStep === 2 && (
                <MotionDiv
                  key="step-2"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <div className="flex items-center justify-between">
                    <button 
                      type="button"
                      onClick={() => setAdvisorStep(1)} 
                      className="text-xs font-semibold text-[#8F8A82] hover:text-[#A38446] flex items-center gap-1 cursor-pointer"
                    >
                      ← Back
                    </button>
                    <span className="text-[10px] text-[#8F8A82] font-mono">Progress: 66%</span>
                  </div>
                  <h3 className="text-base font-bold text-[#1C1917] uppercase tracking-wider text-center">
                    Step 3: What is your primary style goal?
                  </h3>
                  <div className="grid sm:grid-cols-4 gap-4">
                    {[
                      { id: 'cut', label: 'Refine Cut', desc: 'Modern shaping & layering' },
                      { id: 'colour', label: 'Creative Colour', desc: 'Balayage, rich pigmentation' },
                      { id: 'extensions', label: 'Add Thickness', desc: 'ethical volume extensions' },
                      { id: 'style', label: 'Premium Styling', desc: 'Bespoke event blowout' }
                    ].map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => handleAdvisorSelect('goal', item.id)}
                        className="p-4 rounded-xl border border-[#E9E4D5] bg-[#FAF9F5] text-center hover:border-[#A38446] hover:bg-white transition-all cursor-pointer group shadow-2xs active:scale-98"
                      >
                        <span className="font-bold text-sm text-[#1C1917] block mb-1 group-hover:text-[#A38446]">
                          {item.label}
                        </span>
                        <span className="text-[10px] text-[#8F8A82]">
                          {item.desc}
                        </span>
                      </button>
                    ))}
                  </div>
                </MotionDiv>
              )}

              {advisorStep === 3 && advisorRecommendation && (
                <MotionDiv
                  key="step-result"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-6 text-center"
                >
                  <div className="w-12 h-12 bg-[#F5F2EA] border border-[#E9E4D5] text-[#A38446] rounded-full flex items-center justify-center mx-auto animate-bounce">
                    <Sparkles className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-[#A38446] uppercase tracking-widest block mb-1">
                      Our Recommendation
                    </span>
                    <h3 className="text-xl font-bold text-[#1C1917]">
                      {advisorRecommendation.title}
                    </h3>
                    <span className="text-xs font-semibold text-[#8F8A82] block mt-1">
                      Estimated Pricing: {advisorRecommendation.price}
                    </span>
                  </div>

                  <p className="text-sm text-[#6B6661] max-w-md mx-auto leading-relaxed">
                    {advisorRecommendation.description}
                  </p>

                  <div className="bg-[#FAF9F5] border border-[#E9E4D5] rounded-xl p-5 max-w-sm mx-auto text-left">
                    <span className="text-[9px] font-bold text-[#8F8A82] uppercase tracking-widest block mb-2">
                      Inclusions Summary
                    </span>
                    <ul className="space-y-1.5 text-xs text-[#5C5651]">
                      {advisorRecommendation.features.map((feat: string, i: number) => (
                        <li key={i} className="flex items-center gap-2">
                          <span className="text-[#A38446] font-bold">✓</span>
                          {feat}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-wrap justify-center gap-3.5 pt-4">
                    <Button
                      type="button"
                      onClick={applyAdvisorRecommendation}
                      className="bg-[#A38446] hover:bg-[#8F7540] text-white text-xs font-bold uppercase tracking-wider px-6 h-10 shadow-xs"
                    >
                      Autofill Booking Form
                    </Button>
                    <Button
                      type="button"
                      onClick={resetAdvisor}
                      variant="outline"
                      className="border-[#E9E4D5] hover:bg-[#F5F2EA] text-[#6B6661] text-xs font-bold uppercase tracking-wider px-6 h-10"
                    >
                      Retake Quiz
                    </Button>
                  </div>
                </MotionDiv>
              )}
            </AnimatePresenceElement>
          </div>
        </div>
      </section>

      {/* Capabilities Section */}
      <section className="py-24 bg-white border-t border-[#E9E4D5]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-12 text-center max-w-xl mx-auto">
            <span className="text-[10px] font-bold text-[#A38446] tracking-widest uppercase block mb-2">Studio Parameters</span>
            <h2 className="text-3xl font-bold text-[#1C1917] tracking-tight">
              Studio Capabilities
            </h2>
            <p className="text-sm text-[#6B6661] mt-2">
              Luxurious hospitality coupled with strict technical methodologies.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-[#FAF9F5] rounded-2xl border border-[#E9E4D5] p-6 shadow-2xs hover:shadow-md transition-all group">
              <div className="w-10 h-10 bg-white border border-[#E9E4D5] rounded-lg flex items-center justify-center mb-6 shadow-3xs group-hover:bg-[#A38446] transition-all">
                <Scissors className="w-5 h-5 text-[#A38446] group-hover:text-white transition-all" />
              </div>
              <h4 className="font-bold text-[#1C1917] mb-2 uppercase tracking-wide text-sm">Precision Styling</h4>
              <p className="text-xs text-[#6B6661] leading-relaxed">
                Commitment to enhancing individual confidence through structural layouts tailored to face shape architecture.
              </p>
            </div>
            <div className="bg-[#FAF9F5] rounded-2xl border border-[#E9E4D5] p-6 shadow-2xs hover:shadow-md transition-all group">
              <div className="w-10 h-10 bg-white border border-[#E9E4D5] rounded-lg flex items-center justify-center mb-6 shadow-3xs group-hover:bg-[#A38446] transition-all">
                <Sparkles className="w-5 h-5 text-[#A38446] group-hover:text-white transition-all" />
              </div>
              <h4 className="font-bold text-[#1C1917] mb-2 uppercase tracking-wide text-sm">Extension Supply</h4>
              <p className="text-xs text-[#6B6661] leading-relaxed">
                High-quality, ethically sourced hair extensions styled to achieve flawless density and natural volume in Mayfair.
              </p>
            </div>
            <div className="bg-[#FAF9F5] rounded-2xl border border-[#E9E4D5] p-6 shadow-2xs hover:shadow-md transition-all group">
              <div className="w-10 h-10 bg-white border border-[#E9E4D5] rounded-lg flex items-center justify-center mb-6 shadow-3xs group-hover:bg-[#A38446] transition-all">
                <ShieldCheck className="w-5 h-5 text-[#A38446] group-hover:text-white transition-all" />
              </div>
              <h4 className="font-bold text-[#1C1917] mb-2 uppercase tracking-wide text-sm">Trust & Safety</h4>
              <p className="text-xs text-[#6B6661] leading-relaxed">
                A luxurious JW Marriott Grosvenor House salon experience ensuring maximum sanitation, comfort, and precision.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== GALLERY SECTION ===== */}
      <section id="gallery" className="py-24 bg-[#FAF9F5] border-t border-[#E9E4D5]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <span className="text-[10px] font-bold text-[#A38446] tracking-widest uppercase block mb-2">Elite Portfolio</span>
              <h2 className="text-3xl font-bold text-[#1C1917] tracking-tight">
                Bilal's Transformations
              </h2>
              <p className="text-sm text-[#6B6661] mt-2">
                Precision cut & design outcomes from Grosvenor House.
              </p>
            </div>
            
            <div className="flex gap-2 flex-wrap bg-white p-1 rounded-full border border-[#E9E4D5]">
              {galleryFilters.map((filter) => (
                <button
                  key={filter}
                  onClick={() => setActiveGalleryFilter(filter)}
                  className={cn(
                    'px-4 py-1.5 rounded-full text-[10px] font-bold tracking-widest uppercase transition-all cursor-pointer',
                    activeGalleryFilter === filter
                      ? 'bg-[#A38446] text-white shadow-xs'
                      : 'bg-transparent text-[#6B6661] hover:text-[#1C1917]'
                  )}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>

          <MotionDiv layout className="grid grid-cols-2 md:grid-cols-3 gap-6">
            <AnimatePresenceElement mode="popLayout">
              {filteredGallery.map((item) => (
                <MotionDiv
                  key={item.url}
                  layout
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.3 }}
                  className="group relative rounded-xl overflow-hidden border border-[#E9E4D5] cursor-pointer aspect-[3/4] bg-[#FAF9F5] shadow-xs"
                  onClick={() => setLightboxIndex(galleryItems.indexOf(item))}
                >
                  <img
                    src={item.url}
                    alt={item.label}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-103"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1C1917]/80 via-[#1C1917]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-5">
                    <div>
                      <span className="text-[9px] font-bold text-[#A38446] uppercase tracking-widest bg-white/95 px-2 py-0.5 rounded border border-[#E9E4D5]">
                        {item.tag}
                      </span>
                      <p className="text-sm font-bold text-white mt-2 font-serif italic">{item.label}</p>
                    </div>
                  </div>
                </MotionDiv>
              ))}
            </AnimatePresenceElement>
          </MotionDiv>
        </div>
      </section>

      {/* Light-Themed Lightbox */}
      <AnimatePresenceElement>
        {lightboxIndex !== null && (
          <MotionDiv
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-white/95 backdrop-blur-md flex items-center justify-center p-4"
            onClick={() => setLightboxIndex(null)}
          >
            <button
              className="absolute top-5 right-5 text-[#6B6661] hover:text-[#1C1917] transition-colors z-10 w-9 h-9 bg-[#FAF9F5] rounded-full border border-[#E9E4D5] flex items-center justify-center cursor-pointer shadow-xs"
              onClick={() => setLightboxIndex(null)}
            >
              <X className="w-5 h-5" />
            </button>
            <button
              type="button"
              className="absolute left-5 top-1/2 -translate-y-1/2 w-9 h-9 bg-[#FAF9F5] hover:bg-[#F5F2EA] rounded-full border border-[#E9E4D5] flex items-center justify-center text-[#6B6661] hover:text-[#A38446] transition-colors z-10 cursor-pointer shadow-xs"
              onClick={(e: React.MouseEvent) => {
                e.stopPropagation();
                setLightboxIndex((i) =>
                  i === null ? null : (i - 1 + galleryItems.length) % galleryItems.length
                );
              }}
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            
            <MotionDiv
              key={lightboxIndex}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
              className="max-h-[80vh] max-w-lg w-full flex flex-col items-center"
              onClick={(e: React.MouseEvent) => e.stopPropagation()}
            >
              <div className="bg-white p-3 rounded-2xl border border-[#E9E4D5] shadow-lg w-full">
                <img
                  src={galleryItems[lightboxIndex].url}
                  alt={galleryItems[lightboxIndex].label}
                  className="w-full h-auto max-h-[60vh] object-cover rounded-xl"
                />
                <div className="mt-4 flex justify-between items-center px-1">
                  <div>
                    <p className="text-sm font-bold text-[#1C1917] font-serif italic">
                      {galleryItems[lightboxIndex].label}
                    </p>
                    <p className="text-[#8F8A82] text-[10px] uppercase tracking-wider mt-0.5">
                      Item {lightboxIndex + 1} of {galleryItems.length}
                    </p>
                  </div>
                  <span className="text-[9px] font-bold text-[#A38446] bg-[#F5F2EA] px-2.5 py-1 rounded border border-[#E9E4D5]/60 uppercase tracking-widest">
                    {galleryItems[lightboxIndex].tag}
                  </span>
                </div>
              </div>
            </MotionDiv>

            <button
              type="button"
              className="absolute right-5 top-1/2 -translate-y-1/2 w-9 h-9 bg-[#FAF9F5] hover:bg-[#F5F2EA] rounded-full border border-[#E9E4D5] flex items-center justify-center text-[#6B6661] hover:text-[#A38446] transition-colors z-10 cursor-pointer shadow-xs"
              onClick={(e: React.MouseEvent) => {
                e.stopPropagation();
                setLightboxIndex((i) => (i === null ? null : (i + 1) % galleryItems.length));
              }}
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </MotionDiv>
        )}
      </AnimatePresenceElement>

      {/* ===== BOOKING FORM SECTION WITH CUSTOM CALENDAR ===== */}
      <section id="booking" className="py-24 bg-white border-t border-[#E9E4D5]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-12 gap-12 items-start">
            
            {/* Left — Info Details */}
            <div className="lg:col-span-5">
              <SoftActionPill className="mb-6">
                <CalendarDays className="w-3.5 h-3.5" />
                Session Reservations
              </SoftActionPill>
              <h2 className="text-3xl font-bold text-[#1C1917] tracking-tight mb-4">
                Reserve Your Appointment
              </h2>
              <p className="text-sm text-[#6B6661] leading-relaxed mb-10">
                Secure your salon session with Bilal. Configure your schedule on our custom interactive calendar, select a time slot, and submit details. We will confirm via WhatsApp or Email within 2 hours.
              </p>

              <div className="space-y-6">
                {[
                  {
                    icon: <MapPin className="w-4 h-4 text-[#A38446]" />,
                    title: 'Location Node',
                    desc: 'Floor 0, JW Marriott Grosvenor House, 86-90 Park St, Mayfair, London W1K 7TN',
                  },
                  {
                    icon: <Clock className="w-4 h-4 text-[#A38446]" />,
                    title: 'Operation Hours',
                    desc: 'Mon – Sat: 09:30 – 20:30 | Sunday: Closed',
                  },
                  {
                    icon: <MessageCircle className="w-4 h-4 text-[#A38446]" />,
                    title: 'Direct WhatsApp Helpline',
                    desc: '+44 7888 010133 (Mayfair Salon desk)',
                  },
                ].map((item) => (
                  <div key={item.title} className="flex gap-4 items-start">
                    <div className="w-9 h-9 bg-[#FAF9F5] border border-[#E9E4D5] rounded-lg flex items-center justify-center shrink-0 mt-0.5">
                      {item.icon}
                    </div>
                    <div>
                      <p className="text-[10px] font-bold text-[#1C1917] uppercase tracking-widest">
                        {item.title}
                      </p>
                      <p className="text-xs text-[#6B6661] mt-1 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right — Interactive Form & Calendar */}
            <div className="lg:col-span-7 bg-[#FAF9F5] rounded-2xl border border-[#E9E4D5] p-8 shadow-xs">
              {bookingSuccess ? (
                <MotionDiv
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center text-center py-12 gap-5"
                >
                  <div className="w-16 h-16 bg-[#FAF9F5] border border-[#E9E4D5] rounded-full flex items-center justify-center mb-2 shadow-2xs">
                    <CheckCircle2 className="w-8 h-8 text-[#A38446]" />
                  </div>
                  <h3 className="text-xl font-bold text-[#1C1917]">Booking Request Dispatched!</h3>
                  <p className="text-xs text-[#6B6661] max-w-sm leading-relaxed">
                    Our team will verify the selected date ({formData.preferred_date}) at {formData.preferred_time} and confirm booking details via email/WhatsApp within 2 hours.
                  </p>
                  <Button
                    type="button"
                    className="mt-4 bg-[#A38446] hover:bg-[#8F7540] text-white text-xs font-bold uppercase tracking-wider px-6 h-10"
                    onClick={handleResetBooking}
                  >
                    Schedule Another Session
                  </Button>
                </MotionDiv>
              ) : (
                <form onSubmit={handleBookingSubmit} className="space-y-6">
                  
                  <div className="pb-4 border-b border-[#E9E4D5] mb-2 flex justify-between items-center">
                    <div>
                      <h3 className="text-sm font-bold text-[#1C1917] uppercase tracking-wider">Appointment Configuration</h3>
                      <p className="text-[10px] text-[#8F8A82] mt-0.5">Please fulfill the parameters below</p>
                    </div>
                    <span className="text-[9px] font-bold text-white bg-[#A38446] px-2 py-0.5 rounded tracking-wider uppercase">Live Booking</span>
                  </div>

                  {/* Multi-step Details */}
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[9px] font-bold text-[#6B6661] uppercase tracking-widest mb-2">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Your full name"
                        className="w-full h-10 px-3 rounded-lg border border-[#E9E4D5] bg-white text-xs text-[#1C1917] placeholder:text-[#8F8A82] focus:outline-none focus:ring-1 focus:ring-[#A38446] focus:border-[#A38446] transition-colors shadow-2xs"
                      />
                    </div>
                    <div>
                      <label className="block text-[9px] font-bold text-[#6B6661] uppercase tracking-widest mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="your@email.com"
                        className="w-full h-10 px-3 rounded-lg border border-[#E9E4D5] bg-white text-xs text-[#1C1917] placeholder:text-[#8F8A82] focus:outline-none focus:ring-1 focus:ring-[#A38446] focus:border-[#A38446] transition-colors shadow-2xs"
                      />
                    </div>
                  </div>

                   <div className="grid sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-[9px] font-bold text-[#6B6661] uppercase tracking-widest mb-2">
                        Contact Phone
                      </label>
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+44 7XXX XXXXXX"
                        className="w-full h-10 px-3 rounded-lg border border-[#E9E4D5] bg-white text-xs text-[#1C1917] placeholder:text-[#8F8A82] focus:outline-none focus:ring-1 focus:ring-[#A38446] focus:border-[#A38446] transition-colors shadow-2xs"
                      />
                    </div>
                    <div>
                      <label className="block text-[9px] font-bold text-[#6B6661] uppercase tracking-widest mb-2">
                        Styling Protocol *
                      </label>
                      <select
                        required
                        value={formData.service}
                        onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                        className="w-full h-10 px-3 rounded-lg border border-[#E9E4D5] bg-white text-xs text-[#1C1917] focus:outline-none focus:ring-1 focus:ring-[#A38446] focus:border-[#A38446] transition-colors shadow-2xs"
                      >
                        <option value="" disabled>Select salon service</option>
                        <option value="Precision Cut">Precision Cut Standard</option>
                        <option value="Balayage & Highlights">Balayage & Highlights</option>
                        <option value="Full Colour">Full Molecular Colour</option>
                        <option value="Premium Extensions">Premium Hair Extensions</option>
                        <option value="Consultation">Bespoke Styling Consultation</option>
                        <option value="Other">Other Custom Service</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-[9px] font-bold text-[#6B6661] uppercase tracking-widest mb-2">
                        Preferred Stylist *
                      </label>
                      <select
                        required
                        value={formData.stylist}
                        onChange={(e) => setFormData({ ...formData, stylist: e.target.value })}
                        className="w-full h-10 px-3 rounded-lg border border-[#E9E4D5] bg-white text-xs text-[#1C1917] focus:outline-none focus:ring-1 focus:ring-[#A38446] focus:border-[#A38446] transition-colors shadow-2xs"
                      >
                        <option value="bilal">Bilal (Director)</option>
                        <option value="elena">Elena (Master Colourist)</option>
                        <option value="marcus">Marcus (Texture & Extensions)</option>
                      </select>
                    </div>
                  </div>

                  {/* CUSTOM INTERACTIVE CALENDAR MODULE */}
                  <div className="space-y-3">
                    <label className="block text-[9px] font-bold text-[#6B6661] uppercase tracking-widest">
                      Configure Date & Time *
                    </label>
                    <div className="bg-white border border-[#E9E4D5] rounded-xl p-4 shadow-3xs space-y-4">
                      
                      {/* Calendar Navigation */}
                      <div className="flex justify-between items-center pb-2 border-b border-[#FAF9F5]">
                        <span className="text-xs font-bold text-[#1C1917] uppercase tracking-wider">
                          {currentMonth.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
                        </span>
                        <div className="flex gap-1">
                          <button
                            type="button"
                            onClick={() => changeMonth(-1)}
                            className="w-7 h-7 rounded-md border border-[#E9E4D5] bg-[#FAF9F5] flex items-center justify-center text-[#6B6661] hover:text-[#A38446] hover:bg-white cursor-pointer shadow-3xs"
                          >
                            <ChevronLeft className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => changeMonth(1)}
                            className="w-7 h-7 rounded-md border border-[#E9E4D5] bg-[#FAF9F5] flex items-center justify-center text-[#6B6661] hover:text-[#A38446] hover:bg-white cursor-pointer shadow-3xs"
                          >
                            <ChevronRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>

                      {/* Day of Week Headers */}
                      <div className="grid grid-cols-7 gap-1 text-center">
                        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d) => (
                          <span key={d} className="text-[9px] font-bold text-[#8F8A82] uppercase tracking-widest py-1">
                            {d}
                          </span>
                        ))}
                      </div>

                      {/* Calendar Days Grid */}
                      <div className="grid grid-cols-7 gap-1">
                        {renderCalendarDays()}
                      </div>

                      {/* Selection Summary */}
                      {selectedCalendarDate && (
                        <div className="pt-3 border-t border-[#FAF9F5] flex justify-between items-center text-xs">
                          <span className="font-semibold text-[#6B6661]">Selected Date:</span>
                          <span className="font-bold text-[#A38446] bg-[#F5F2EA] px-2.5 py-0.5 rounded border border-[#E9E4D5]/40">
                            {selectedCalendarDate.toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric', year: 'numeric' })}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* TIME SLOT PICKER MODULE */}
                  {selectedCalendarDate && (
                    <MotionDiv
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="space-y-3"
                    >
                      <label className="block text-[9px] font-bold text-[#6B6661] uppercase tracking-widest">
                        Available Hour Node *
                      </label>
                      <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                        {timeSlots.map((slot) => (
                          <button
                            key={slot}
                            type="button"
                            onClick={() => setFormData({ ...formData, preferred_time: slot })}
                            className={cn(
                              "py-2 px-1 rounded-md text-xs font-bold transition-all border cursor-pointer text-center",
                              formData.preferred_time === slot
                                ? "bg-[#A38446] text-white border-[#A38446] shadow-sm scale-98"
                                : "bg-white border-[#E9E4D5] text-[#3E3A36] hover:border-[#A38446] hover:bg-[#FAF9F5]"
                            )}
                          >
                            {slot}
                          </button>
                        ))}
                      </div>
                    </MotionDiv>
                  )}

                  {/* Textarea Notes */}
                  <div>
                    <label className="block text-[9px] font-bold text-[#6B6661] uppercase tracking-widest mb-2">
                      Additional Parameters & Styling Goals
                    </label>
                    <textarea
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="List your inspiration, density concerns or any parameters Bilal should know..."
                      rows={3}
                      className="w-full px-3 py-2.5 rounded-lg border border-[#E9E4D5] bg-white text-xs text-[#1C1917] placeholder:text-[#8F8A82] focus:outline-none focus:ring-1 focus:ring-[#A38446] focus:border-[#A38446] transition-colors shadow-2xs resize-none"
                    />
                  </div>

                  {/* Submit Button */}
                  <Button
                    type="submit"
                    disabled={bookingMutation.isPending}
                    className="w-full h-12 bg-[#A38446] hover:bg-[#8F7540] text-white rounded-md font-bold text-xs uppercase tracking-widest shadow-md transition-all active:scale-98"
                  >
                    {bookingMutation.isPending ? (
                      <>
                        <Loader2
                          className="w-4 h-4 mr-2"
                          style={{ animation: 'spin 1s linear infinite' }}
                        />
                        Verifying Parameters...
                      </>
                    ) : (
                      <>
                        Request Reserved Session Slot
                        <ArrowRight className="ml-2 w-4 h-4" />
                      </>
                    )}
                  </Button>
                  
                  <p className="text-center text-[10px] text-[#8F8A82] tracking-wide uppercase">
                    Desk Support: Hot-routing{' '}
                    <a
                      href="https://wa.me/447888010133"
                      target="_blank"
                      className="text-[#A38446] font-bold hover:underline"
                    >
                      +44 7888 010133
                    </a>
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-[#E9E4D5] pt-16 pb-8 text-[#5C5651]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
            <div className="md:col-span-1">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-8 h-8 bg-[#A38446] rounded-md flex items-center justify-center shadow-2xs">
                  <span className="text-white text-[10px] font-bold">4K</span>
                </div>
                <span className="text-sm font-bold text-[#1C1917] tracking-wider uppercase">
                  4K Hair Studio London
                </span>
              </div>
              <p className="text-xs text-[#6B6661] max-w-xs mb-6 leading-relaxed">
                Floor 0 · JW Marriott Grosvenor House London<br />
                86, 90 Park St, London W1K 7TN, United Kingdom
              </p>
              <div className="flex gap-4">
                <a
                  href="tel:+447888010133"
                  className="w-8 h-8 rounded-full border border-[#E9E4D5] bg-[#FAF9F5] flex items-center justify-center hover:bg-white cursor-pointer transition-colors shadow-2xs"
                >
                  <Phone className="w-3.5 h-3.5 text-[#6B6661]" />
                </a>
                <a
                  href="https://4khairstudiolondon.co.uk"
                  target="_blank"
                  className="w-8 h-8 rounded-full border border-[#E9E4D5] bg-[#FAF9F5] flex items-center justify-center hover:bg-white cursor-pointer transition-colors shadow-2xs"
                >
                  <ExternalLink className="w-3.5 h-3.5 text-[#6B6661]" />
                </a>
                <a
                  href="https://wa.me/447888010133"
                  target="_blank"
                  className="w-8 h-8 rounded-full border border-[#E9E4D5] bg-[#FAF9F5] flex items-center justify-center hover:bg-white cursor-pointer transition-colors shadow-2xs"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-[#6B6661]" />
                </a>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-8 md:col-span-2">
              <div>
                <h5 className="text-[10px] font-bold text-[#1C1917] uppercase tracking-widest mb-6">
                  Salon Capabilities
                </h5>
                <ul className="space-y-3.5 text-xs text-[#6B6661]">
                  <li>Precision Laying & Cut</li>
                  <li>Molecular Colour matching</li>
                  <li>Ethical Extensions System</li>
                  <li>Digital Structure Diagnostic</li>
                </ul>
              </div>
              <div>
                <h5 className="text-[10px] font-bold text-[#1C1917] uppercase tracking-widest mb-6">
                  Desk Hours
                </h5>
                <ul className="space-y-3.5 text-xs text-[#6B6661]">
                  <li className="flex justify-between">
                    <span>Mon - Sat</span> <span className="font-semibold text-[#1C1917]">09:30 - 20:30</span>
                  </li>
                  <li className="flex justify-between">
                    <span>Sunday</span> <span className="text-[#8F8A82]">Closed</span>
                  </li>
                  <li className="text-[#A38446] font-bold pt-2 uppercase tracking-wide text-[10px]">LGBTQ+ Friendly Node</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="pt-8 border-t border-[#E9E4D5] flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-[9px] text-[#8F8A82] uppercase tracking-widest">
              © 2026 4K HAIR STUDIO LONDON. MAYFAIR, UNITED KINGDOM.
            </p>
            <div className="flex items-center gap-6">
              <span className="text-[9px] text-[#8F8A82] uppercase tracking-widest">
                JW MARRIOTT GROSVENOR HOUSE
              </span>
              <span className="text-[9px] text-[#A38446] uppercase tracking-widest font-bold underline decoration-[#E9E4D5] underline-offset-4 cursor-pointer hover:text-[#8F7540] transition-colors">
                MAYFAIR CORE
              </span>
            </div>
          </div>
        </div>
      </footer>

      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Playfair+Display:ital,wght@0,600;1,600&display=swap');

        .font-inter {
          font-family: 'Inter', sans-serif;
        }
        
        .font-serif {
          font-family: 'Playfair Display', serif;
        }

        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}
