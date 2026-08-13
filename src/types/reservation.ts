export type RoomCategory = 'all' | 'jacuzzi' | 'sauna' | 'ocean' | 'themed';

export type BookingMode = 'hours' | 'night';

export interface Room {
  id: string;
  name: string;
  category: RoomCategory;
  categoryLabel: string;
  description: string;
  priceHours: number; // For 6h/7h
  priceNight: number; // Full night
  hoursLimit: number; // 6 or 7
  image: string;
  features: string[];
  capacity: string;
  parking: boolean;
  hasJacuzzi: boolean;
  hasSauna: boolean;
  hasOceanView: boolean;
  badge?: string;
}

export interface AddOnService {
  id: string;
  name: string;
  description: string;
  price: number;
  icon: string;
  category: 'romantic' | 'beverage' | 'comfort';
}

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'piqueos' | 'platos' | 'bebidas' | 'cocteles';
  image: string;
  popular?: boolean;
}

export interface CustomerData {
  fullName: string;
  documentNumber: string;
  email: string;
  phone: string;
  specialRequests?: string;
}

export interface Reservation {
  id: string;
  code: string;
  roomId: string;
  roomName: string;
  roomImage: string;
  bookingMode: BookingMode;
  date: string;
  timeSlot: string;
  durationText: string;
  customer: CustomerData;
  selectedAddOns: { addOn: AddOnService; quantity: number }[];
  selectedMenuItems: { item: MenuItem; quantity: number }[];
  roomPrice: number;
  addOnsPrice: number;
  menuPrice: number;
  totalPrice: number;
  paymentMethod: 'yape_plin' | 'card' | 'reception';
  paymentStatus: 'pending' | 'paid' | 'verified';
  createdAt: string;
  qrCodeUrl: string;
}
