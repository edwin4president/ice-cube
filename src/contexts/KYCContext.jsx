import { createContext, useContext, useState, useEffect } from 'react';

const KYCContext = createContext(null);

const STORAGE_KEY = 'ice_kyc';

const emptyKYC = {
  fullName: '',
  dateOfBirth: '',
  gender: '',
  governmentId: '',
  bloodType: '',
  primaryPhone: '',
  secondaryPhone: '',
  address: '',
  region: '',
  nearestLandmark: '',
  primaryContactName: '',
  primaryContactPhone: '',
  secondaryContactName: '',
  secondaryContactPhone: '',
  allergies: '',
  healthConditions: '',
};

export function KYCProvider({ children }) {
  const [kyc, setKyc] = useState(emptyKYC);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        setKyc({ ...emptyKYC, ...parsed });
      }
    } catch {
      localStorage.removeItem(STORAGE_KEY);
    }
  }, []);

  const updateKyc = (data) => {
    const next = { ...kyc, ...data };
    setKyc(next);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  };

  const isComplete = () => {
    return Object.entries(kyc).every(([, v]) => String(v || '').trim() !== '');
  };

  return (
    <KYCContext.Provider value={{ kyc, updateKyc, isComplete }}>
      {children}
    </KYCContext.Provider>
  );
}

export function useKYC() {
  const ctx = useContext(KYCContext);
  if (!ctx) throw new Error('useKYC must be used within KYCProvider');
  return ctx;
}
