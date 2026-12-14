import { useState, useEffect } from 'react';
import { ConfigurationQueryService } from '../../services/query/ConfigurationQueryService';
import { ConfigurationApplicationService } from '../../services/application/ConfigurationApplicationService';
import type { BookingConfig } from '../../types/configuration.types';

export const useBookingConfiguration = () => {
  const [bookingConfig, setBookingConfig] = useState<BookingConfig | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const queryService = new ConfigurationQueryService();
  const appService = new ConfigurationApplicationService();

  useEffect(() => {
    queryService.getBookingConfig().then((data) => {
      setBookingConfig(data);
      setIsLoading(false);
    });
  }, []);

  const updateBookingConfig = async (data: Partial<BookingConfig>, updatedBy: string = 'Admin User') => {
    const updatedDraft = await appService.updateBookingConfig({ updatedBy, data });
    setBookingConfig(updatedDraft.booking);
  };

  return { bookingConfig, isLoading, updateBookingConfig };
};
