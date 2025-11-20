import React from 'react';

export interface Reservation {
  id: string;
  dealerCode: string;
  dealerName: string;
  date: string;
  vehicle: string;
  customerName: string;
  phoneNumber: string;
  email: string;
  recommender: string;
  salesConsultant: string;
  status: 'Pending' | 'Confirmed' | 'Completed' | 'Cancelled';
}

export interface MenuItem {
  id: string;
  label: string;
  icon?: React.ReactNode;
  children?: MenuItem[];
  isOpen?: boolean;
}

export interface FilterState {
  distributorName: string;
  dealerName: string;
  status: string;
  email: string;
  dealerGroupName: string;
  dateRange: string;
  customerName: string;
}