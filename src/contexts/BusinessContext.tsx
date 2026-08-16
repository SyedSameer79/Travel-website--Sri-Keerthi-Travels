import React, { createContext, useContext, useEffect, useState } from 'react';
import { BusinessSettings } from '@/types';
import { DEFAULT_BUSINESS_SETTINGS } from '@/utils/constants';
import { businessService } from '@/services/businessService';

interface BusinessContextType {
  settings: BusinessSettings;
  isLoading: boolean;
  refreshSettings: () => Promise<void>;
  updateSettings: (newSettings: Partial<BusinessSettings>) => Promise<void>;
}

const BusinessContext = createContext<BusinessContextType | undefined>(undefined);

export const BusinessProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [settings, setSettings] = useState<BusinessSettings>(DEFAULT_BUSINESS_SETTINGS);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  const fetchSettings = async () => {
    try {
      const data = await businessService.getSettings();
      setSettings(data);
    } catch (err) {
      console.warn('Failed to load business settings, using default profile:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchSettings();
  }, []);

  const updateSettings = async (newSettings: Partial<BusinessSettings>) => {
    const updated = await businessService.updateSettings(newSettings);
    setSettings(updated);
  };

  return (
    <BusinessContext.Provider
      value={{
        settings,
        isLoading,
        refreshSettings: fetchSettings,
        updateSettings,
      }}
    >
      {children}
    </BusinessContext.Provider>
  );
};

export const useBusiness = (): BusinessContextType => {
  const context = useContext(BusinessContext);
  if (!context) {
    throw new Error('useBusiness must be used within a BusinessProvider');
  }
  return context;
};
