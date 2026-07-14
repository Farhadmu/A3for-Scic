export interface User {
  id: string;
  name: string;
  email: string;
  role: 'user' | 'admin';
}

export interface ServiceItem {
  _id: string;
  title: string;
  category: string;
  shortDescription: string;
  fullDescription: string;
  price: number;
  deliveryTime: string;
  experienceLevel: string;
  skills: string[];
  image: string;
  portfolio?: string;
  rating: number;
  freelancerId: string;
  createdAt: string;
}
