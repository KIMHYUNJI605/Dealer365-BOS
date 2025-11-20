import React from 'react';
import { Reservation, MenuItem } from './types';
import { 
  Car, 
  Settings, 
  Users,
  Building2,
  Layers,
  Download,
  Shield,
  Store,
  Network,
  Smartphone,
  Headset
} from 'lucide-react';

export const MOCK_RESERVATIONS: Reservation[] = [
  {
    id: '1',
    dealerCode: 'DLR-001',
    dealerName: 'Hyundai Downtown',
    date: '2023-11-15 10:00 AM',
    vehicle: 'IONIQ 5',
    customerName: 'Alice Johnson',
    phoneNumber: '+1 (555) 010-2345',
    email: 'alice.j@example.com',
    recommender: 'Online Ad',
    salesConsultant: 'Michael Scott',
    status: 'Confirmed',
  },
  {
    id: '2',
    dealerCode: 'DLR-045',
    dealerName: 'Westside Auto Group',
    date: '2023-11-15 02:00 PM',
    vehicle: 'Tucson Hybrid',
    customerName: 'Robert Smith',
    phoneNumber: '+1 (555) 012-9988',
    email: 'r.smith99@example.com',
    recommender: 'Friend',
    salesConsultant: 'Jim Halpert',
    status: 'Pending',
  },
  {
    id: '3',
    dealerCode: 'DLR-001',
    dealerName: 'Hyundai Downtown',
    date: '2023-11-16 09:30 AM',
    vehicle: 'Palisade',
    customerName: 'Elena Rodriguez',
    phoneNumber: '+1 (555) 123-4567',
    email: 'elena.r@example.com',
    recommender: 'Walk-in',
    salesConsultant: 'Dwight Schrute',
    status: 'Completed',
  },
  {
    id: '4',
    dealerCode: 'DLR-102',
    dealerName: 'North Star Motors',
    date: '2023-11-16 11:00 AM',
    vehicle: 'Elantra N',
    customerName: 'David Kim',
    phoneNumber: '+1 (555) 987-6543',
    email: 'dkim_tech@example.com',
    recommender: 'Social Media',
    salesConsultant: 'Pam Beesly',
    status: 'Cancelled',
  },
  {
    id: '5',
    dealerCode: 'DLR-001',
    dealerName: 'Hyundai Downtown',
    date: '2023-11-17 04:00 PM',
    vehicle: 'Santa Fe',
    customerName: 'Sarah Connor',
    phoneNumber: '+1 (555) 555-1212',
    email: 's.connor@skynet.com',
    recommender: 'Return Customer',
    salesConsultant: 'Michael Scott',
    status: 'Confirmed',
  },
  {
    id: '6',
    dealerCode: 'DLR-005',
    dealerName: 'Eastside Motors',
    date: '2023-11-18 09:00 AM',
    vehicle: 'Sonata',
    customerName: 'James Miller',
    phoneNumber: '+1 (555) 333-4444',
    email: 'james.m@example.com',
    recommender: 'Billboard',
    salesConsultant: 'Andy Bernard',
    status: 'Pending',
  },
  {
    id: '7',
    dealerCode: 'DLR-008',
    dealerName: 'City Center Auto',
    date: '2023-11-18 01:30 PM',
    vehicle: 'Kona Electric',
    customerName: 'Linda Davis',
    phoneNumber: '+1 (555) 777-8888',
    email: 'linda.d@example.com',
    recommender: 'Web Search',
    salesConsultant: 'Phyllis Vance',
    status: 'Confirmed',
  },
];

// Icons are ONLY for Level 1 items
export const SIDEBAR_MENU: MenuItem[] = [
  {
    id: 'smart-test-drive',
    label: 'Smart Test Drive',
    icon: <Car size={20} />,
    children: [
      { id: 'dashboard', label: 'Dashboard' },
      { 
        id: 'test-drive', 
        label: 'Test Drive', 
        children: [
            { id: 'reservation', label: 'Reservation & visit' },
            { id: 'documents', label: 'Test drive documents' },
            { id: 'records', label: 'Test drive records' },
        ]
      },
      { id: 'monitoring', label: 'Real-time monitoring' },
      {
        id: 'kpi-reports',
        label: 'KPI reports',
        children: [
          { id: 'td-ratio', label: 'Test drive ratio' },
          { id: 'td-utilization', label: 'Test drive utilization' },
          { id: 'sales-conversion', label: 'Sales conversion ratio' },
        ]
      },
      { id: 'vehicle-code', label: 'Vehicle code management' },
      { id: 'survey-form', label: 'Survey form' },
    ]
  },
  {
    id: 'smart-sales-care',
    label: 'Smart Sales Care',
    icon: <Headset size={20} />,
    children: [
      { id: 'ssc-dashboard', label: 'Dashboard' },
      { 
        id: 'ssc-reports', 
        label: 'Reports',
        children: [
          { id: 'user-report', label: 'User report' },
          { id: 'customer-report', label: 'Customer report' },
          { id: 'activity-report', label: 'Customer activity report' },
          { id: 'usage-report', label: 'SSC Usage report' },
        ]
      },
      { id: 'customers', label: 'Customers' },
      { id: 'customer-activities', label: 'Customer activities' },
      { id: 'documents', label: 'Documents' },
      { id: 'follow-up', label: 'Customer follow up' },
    ]
  },
  {
    id: 'dealers',
    label: 'Dealers',
    icon: <Store size={20} />,
  },
  {
    id: 'distributor',
    label: 'Dealers for distributor',
    icon: <Building2 size={20} />,
  },
  {
    id: 'groups',
    label: 'Dealers for dealer groups',
    icon: <Users size={20} />,
  },
  {
    id: 'editions',
    label: 'Editions',
    icon: <Layers size={20} />,
  },
  {
    id: 'org-groups',
    label: 'Organization groups',
    icon: <Network size={20} />,
  },
  {
    id: 'download',
    label: 'App download',
    icon: <Smartphone size={20} />,
    children: [
      { id: 'dl-smart-test-drive', label: 'Smart Test Drive' },
      { id: 'dl-smart-sales-care', label: 'Smart Sales Care' },
    ]
  },
  {
    id: 'admin',
    label: 'Administration',
    icon: <Settings size={20} />,
    children: [
      { id: 'org-units', label: 'Organization units' },
      { id: 'roles', label: 'Roles' },
      { id: 'users', label: 'Users' },
      { id: 'languages', label: 'Languages' },
      { id: 'audit-logs', label: 'Audit logs' },
      { id: 'maintenance', label: 'Maintenance' },
      { id: 'deal-stage', label: 'Deal stage' },
      { id: 'calendar-mgmt', label: 'Calendar management' },
      { 
        id: 'product-config', 
        label: 'Product configuration setting',
        children: [
          { id: 'product-display', label: 'Product display management' },
          { id: 'product-category', label: 'Product category management' },
        ]
      },
      { id: 'ksp-settings', label: 'Ksp showing settings' },
      { id: 'app-version', label: 'App version management' },
      { 
        id: 'patch-system', 
        label: 'Patch system',
        children: [
            { id: 'patch-server', label: 'Patch server management' },
            { id: 'patch-manifests', label: 'Patch manifests' },
        ]
      },
      { id: 'system-code', label: 'System code management' },
      { id: 'consultation-call', label: 'Consultation call setting' },
      { id: 'app-settings', label: 'Application settings' },
      { id: 'system-settings', label: 'System settings' },
    ]
  },
];
