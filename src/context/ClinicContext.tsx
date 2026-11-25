import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Treatment, DOCTOR_PROFILE } from '../data/clinicData';

interface ClinicContextType {
  currency: 'PEN' | 'USD';
  setCurrency: (c: 'PEN' | 'USD') => void;
  formatPrice: (pen: number, usd?: number) => string;
  isBookingOpen: boolean;
  setBookingOpen: (open: boolean) => void;
  selectedTreatment: Treatment | null;
  setSelectedTreatment: (t: Treatment | null) => void;
  bookingTreatmentName: string;
  openBooking: (treatmentName?: string) => void;
  closeBooking: () => void;
  buildWhatsAppUrl: (customMsg?: string) => string;
  activeFilter: string;
  setActiveFilter: (f: string) => void;
}

const ClinicContext = createContext<ClinicContextType | undefined>(undefined);

export const ClinicProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [currency, setCurrency] = useState<'PEN' | 'USD'>('PEN');
  const [isBookingOpen, setBookingOpen] = useState(false);
  const [selectedTreatment, setSelectedTreatment] = useState<Treatment | null>(null);
  const [bookingTreatmentName, setBookingTreatmentName] = useState<string>('');
  const [activeFilter, setActiveFilter] = useState<string>('todos');

  const formatPrice = (pen: number, usd?: number): string => {
    const usdVal = usd ?? Math.round(pen / 3.75);
    if (currency === 'PEN') {
      return `S/ ${pen.toLocaleString('es-PE')}`;
    }
    return `$ ${usdVal.toLocaleString('en-US')}`;
  };

  const openBooking = (treatmentName: string = '') => {
    setBookingTreatmentName(treatmentName);
    setBookingOpen(true);
  };

  const closeBooking = () => {
    setBookingOpen(false);
    setBookingTreatmentName('');
  };

  const buildWhatsAppUrl = (customMsg?: string): string => {
    const cleanPhone = DOCTOR_PROFILE.phone.replace(/[^0-9]/g, '');
    const defaultMsg = customMsg
      ? customMsg
      : bookingTreatmentName
      ? `Hola Clínica Dr. Adrián Castellanos, deseo agendar una valoración médica presencial para: ${bookingTreatmentName}.`
      : `Hola Clínica Dr. Adrián Castellanos, deseo agendar una consulta médica de valoración en Miraflores / San Isidro.`;
    return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(defaultMsg)}`;
  };

  return (
    <ClinicContext.Provider
      value={{
        currency,
        setCurrency,
        formatPrice,
        isBookingOpen,
        setBookingOpen,
        selectedTreatment,
        setSelectedTreatment,
        bookingTreatmentName,
        openBooking,
        closeBooking,
        buildWhatsAppUrl,
        activeFilter,
        setActiveFilter,
      }}
    >
      {children}
    </ClinicContext.Provider>
  );
};

export const useClinic = (): ClinicContextType => {
  const context = useContext(ClinicContext);
  if (!context) {
    throw new Error('useClinic must be used within a ClinicProvider');
  }
  return context;
};
