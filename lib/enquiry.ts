export const enquiryInterests = [
  { label: 'Buy', category: 'Buyer' },
  { label: 'Rent', category: 'Rental Tenant' },
  { label: 'Sell', category: 'Seller' },
  { label: 'Give Property on Rent', category: 'Rental Owner / Landlord' },
  { label: 'New Projects', category: 'New Project' },
  { label: 'Commercial Property', category: 'Commercial Property' },
];
export const enquiryLocations = ['Vasai West', 'Vasai East', 'Nalasopara West', 'Nalasopara East', 'Virar West', 'Virar East', 'Other'];
export const enquiryConfigurations = ['1 RK', '1 BHK', '2 BHK', '3 BHK', '4 BHK', 'Shop', 'Office', 'Other'];
export const purchaseBudgets = ['Below ₹20 Lakhs', '₹20–30 Lakhs', '₹30–50 Lakhs', '₹50–75 Lakhs', '₹75 Lakhs–1 Crore', '₹1–2 Crore', 'Above ₹2 Crore', 'Not Decided'];
export const rentalBudgets = ['Below ₹10,000 / month', '₹10,000–15,000 / month', '₹15,000–25,000 / month', '₹25,000–40,000 / month', '₹40,000–60,000 / month', 'Above ₹60,000 / month', 'Not Decided'];
export const isRentalCategory = (category: string) => category === 'Rental Tenant' || category === 'Rental Owner / Landlord';

import { services, type Listing } from './catalog';
export type EnquiryContext = {
  category: string;
  service?: string;
  location?: string;
  budget?: string;
  propertyId?: string;
  projectId?: string;
  projectName?: string;
  popup?: boolean;
};
export function pageEnquiryContext(path: string, inventory: Listing[], filters: Record<string,string> = {}): EnquiryContext {
  const listing = inventory.find(item => path === (item.kind === 'project' ? '/projects/' : '/properties/') + item.slug);
  if (listing) return {
    category: listing.kind === 'project' ? 'New Project' : listing.type === 'Commercial' ? 'Commercial Property' : listing.transaction === 'Rent' ? 'Rental Tenant' : 'Buyer',
    service: listing.title,
    location: listing.location,
    propertyId: listing.kind === 'property' ? listing.id : undefined,
    projectId: listing.kind === 'project' ? listing.id : undefined,
    projectName: listing.kind === 'project' ? listing.title : listing.details.projectName,
  };
  const service = services.find(item => path === '/services/' + item.slug);
  if (service) return { category: service.category, service: service.title };
  if (path === '/new-projects') return { category: 'New Project', service: 'New projects' };
  if (path === '/emi-calculator') return { category: 'Home Loan', service: 'Home loan / EMI assistance' };
  if (path === '/properties') return {
    category: filters.type === 'Commercial' ? 'Commercial Property' : filters.transaction === 'Rent' ? 'Rental Tenant' : 'Buyer',
    service: filters.type === 'Commercial' ? 'Commercial property search' : filters.transaction === 'Rent' ? 'Rental property search' : 'Buy property search',
    location: filters.location,
  };
  return { category: 'General Enquiry' };
}
