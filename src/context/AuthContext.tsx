import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useToast } from './ToastContext';

export interface UserAddress {
  id: string;
  firstName: string;
  lastName: string;
  street: string;
  city: string;
  state: string;
  zip: string;
  country: string;
  isDefault: boolean;
}

export interface UserOrder {
  id: string;
  orderNumber: string;
  date: string;
  total: number;
  status: 'Processing' | 'Shipped' | 'Delivered' | 'Cancelled';
  itemsCount: number;
  itemsSummary: string;
}

export interface UserProfile {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  skinType?: string;
  primaryConcern?: string;
  addresses: UserAddress[];
  orders: UserOrder[];
}

interface AuthContextType {
  user: UserProfile | null;
  isLoggedIn: boolean;
  login: (email: string, pass: string) => boolean;
  register: (firstName: string, lastName: string, email: string, pass: string) => boolean;
  logout: () => void;
  updateProfile: (updated: Partial<UserProfile>) => void;
  addAddress: (addr: Omit<UserAddress, 'id'>) => void;
  deleteAddress: (id: string) => void;
  placeOrder: (order: Omit<UserOrder, 'id' | 'orderNumber' | 'date'>) => string;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const DEMO_USER: UserProfile = {
  id: 'usr-101',
  firstName: 'Isabella',
  lastName: 'Vance',
  email: 'isabella@example.com',
  phone: '+1 (555) 234-5678',
  skinType: 'Combination',
  primaryConcern: 'Hydration & Glass Skin Radiance',
  addresses: [
    {
      id: 'addr-1',
      firstName: 'Isabella',
      lastName: 'Vance',
      street: '742 Fifth Avenue, Apt 14B',
      city: 'New York',
      state: 'NY',
      zip: '10019',
      country: 'United States',
      isDefault: true
    }
  ],
  orders: [
    {
      id: 'ord-8891',
      orderNumber: 'AUR-2026-8891',
      date: '2026-08-01',
      total: 126.00,
      status: 'Delivered',
      itemsCount: 2,
      itemsSummary: 'Celestial Youth Elixir, Hydra-Plump Cream'
    }
  ]
};

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const { showToast } = useToast();
  const [user, setUser] = useState<UserProfile | null>(() => {
    const saved = localStorage.getItem('aura_user');
    return saved ? JSON.parse(saved) : DEMO_USER;
  });

  useEffect(() => {
    if (user) {
      localStorage.setItem('aura_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('aura_user');
    }
  }, [user]);

  const login = (email: string, pass: string): boolean => {
    if (!email || !pass) {
      showToast('Please enter both email and password.', 'error');
      return false;
    }
    const loggedUser: UserProfile = {
      ...DEMO_USER,
      email
    };
    setUser(loggedUser);
    showToast(`Welcome back, ${loggedUser.firstName}!`, 'success');
    return true;
  };

  const register = (firstName: string, lastName: string, email: string, pass: string): boolean => {
    if (!firstName || !email || !pass) {
      showToast('Please fill in all required registration fields.', 'error');
      return false;
    }
    const newUser: UserProfile = {
      id: `usr-${Date.now()}`,
      firstName,
      lastName,
      email,
      addresses: [],
      orders: []
    };
    setUser(newUser);
    showToast(`Account created successfully! Welcome to Aura Luxe, ${firstName}.`, 'success');
    return true;
  };

  const logout = () => {
    setUser(null);
    showToast('You have been logged out.', 'info');
  };

  const updateProfile = (updated: Partial<UserProfile>) => {
    if (!user) return;
    setUser((prev) => (prev ? { ...prev, ...updated } : null));
    showToast('Profile settings updated successfully.', 'success');
  };

  const addAddress = (addr: Omit<UserAddress, 'id'>) => {
    if (!user) return;
    const newAddr: UserAddress = {
      ...addr,
      id: `addr-${Date.now()}`
    };
    setUser((prev) => {
      if (!prev) return null;
      const updatedAddresses = addr.isDefault
        ? prev.addresses.map((a) => ({ ...a, isDefault: false }))
        : prev.addresses;
      return {
        ...prev,
        addresses: [...updatedAddresses, newAddr]
      };
    });
    showToast('Address added to your address book.', 'success');
  };

  const deleteAddress = (id: string) => {
    if (!user) return;
    setUser((prev) =>
      prev ? { ...prev, addresses: prev.addresses.filter((a) => a.id !== id) } : null
    );
    showToast('Address deleted.', 'info');
  };

  const placeOrder = (orderData: Omit<UserOrder, 'id' | 'orderNumber' | 'date'>): string => {
    const orderNum = `AUR-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    const newOrder: UserOrder = {
      ...orderData,
      id: `ord-${Date.now()}`,
      orderNumber: orderNum,
      date: new Date().toISOString().split('T')[0]
    };

    if (user) {
      setUser((prev) => (prev ? { ...prev, orders: [newOrder, ...prev.orders] } : null));
    }

    return orderNum;
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoggedIn: !!user,
        login,
        register,
        logout,
        updateProfile,
        addAddress,
        deleteAddress,
        placeOrder
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};
