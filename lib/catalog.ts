import { business } from './business';
export const phone = '+91 77740 12351';
export const whatsapp = 'https://wa.me/917774012351';
export const locations = ['Vasai West', 'Vasai East', 'Nalasopara West', 'Nalasopara East', 'Virar West', 'Virar East', 'Nearby areas'];
export const categories = ['Buyer', 'Seller', 'Rental Tenant', 'Rental Owner / Landlord', 'New Project', 'Commercial Property', 'Home Loan', 'Interior & Renovation', 'Plumbing / Electrical / Home Improvement', 'Legal & Documentation', 'General Enquiry'];
export const pipeline = ['New', 'Contacted', 'Interested', 'Site Visit Scheduled', 'Site Visit Completed', 'Follow-up', 'Negotiation', 'Deal Closed', 'Lost'];
export const services = [
    { slug: 'buying-selling', title: 'Property buying & selling', short: 'Your next chapter starts with the right property.', image: 'residential', category: 'Buyer', items: ['Buy Residential Property', 'Buy Commercial Property', 'Sell Your Property', 'Resale Properties', 'Property Investment', 'Property Valuation Assistance'], description: 'From your first home to your next investment, explore residential and commercial property opportunities with local requirement matching, site visits and transaction coordination.' },
    { slug: 'rental-services', title: 'Rental services', short: 'A space that fits. A move that feels right.', image: 'rental', category: 'Rental Tenant', items: ['Find Property on Rent', 'Give Your Property on Rent', 'Residential Rental', 'Commercial Rental', 'Tenant Finding Assistance', 'Rental Property Management'], description: 'Find a home or commercial space to rent, or connect your property with prospective tenants. Share your budget, location, furnishing preferences and move-in timeline.' },
    { slug: 'new-projects', title: 'New projects & real estate', short: 'Explore what’s next in your neighbourhood.', image: 'commercial', category: 'New Project', items: ['New Residential Projects', 'Under-Construction Projects', 'Ready-to-Move Properties', 'Commercial Projects', 'Builder & Developer Collaboration'], description: 'Discuss new launches, under-construction and ready-to-move projects across Vasai–Virar. Request current project information, MahaRERA details and a site visit before making a decision.' },
    { slug: 'home-loan', title: 'Home loan assistance', short: 'Bring clarity to the financial side of home.', image: 'loan', category: 'Home Loan', items: ['Home Loan Assistance', 'Home Loan Eligibility Guidance', 'EMI Calculation', 'Down Payment Guidance', 'Loan Documentation Assistance', 'Property Investment Consultation'], description: 'Understand indicative EMIs, down payments and documentation requirements with assistance coordinating your loan enquiry. Vasai Realtors is not a bank or lender. Approval, rates and eligibility are decided by the financial institution.' },
    { slug: 'interiors', title: 'Interior & home improvement', short: 'Make your new address feel like you.', image: 'investment', category: 'Interior & Renovation', items: ['Interior Designing', 'Modular Kitchen', 'Wardrobe & Furniture', 'False Ceiling', 'Painting & Renovation', 'Home Decoration', 'Electrical Work', 'Plumbing Work', 'Carpentry Work', 'Home Maintenance'], description: 'Discuss interiors, renovation and everyday home improvement needs. Share your space, scope and budget so the team can coordinate suitable service assistance and a project-specific quotation.' },
    { slug: 'documentation', title: 'Legal & documentation assistance', short: 'Move forward with the paperwork in order.', image: 'hero', category: 'Legal & Documentation', items: ['Property Documentation Assistance', 'Agreement Assistance', 'Registration Guidance', 'Property Verification Coordination', 'Rental Agreement Assistance'], description: 'Get assistance coordinating property documentation, agreements, registration and verification. These are assistance and coordination services; legal advice must come from a qualified legal professional.' }
];
export function serviceCategory(item: string, fallback: string) { if (/Sell Your/.test(item))
    return 'Seller'; if (/Give Your|Tenant Finding|Management/.test(item))
    return 'Rental Owner / Landlord'; if (/Commercial/.test(item))
    return 'Commercial Property'; if (/Electrical|Plumbing|Carpentry|Maintenance/.test(item))
    return 'Plumbing / Electrical / Home Improvement'; return fallback; }
export type Listing = {
    id: string;
    slug: string;
    kind: 'property' | 'project';
    title: string;
    status: string;
    transaction: string;
    type: string;
    location: string;
    configuration: string;
    price: number;
    area: number;
    description: string;
    images: string[];
    details: Record<string, string>;
    featured?:boolean;
    publishedAt?:string;
    updatedAt?:string;
};
export const defaultSettings = { googleBusinessProfileUrl: business.mapsURL, googleReviewSubmissionUrl: '', googlePlaceId: 'ChIJf1GX44Ov5zsRcq12woWWtxA', googleProfileConfirmed: true, popupEnabled: true, popupDelay: 5, popupFrequency: 'session', heroTitle: 'FIND YOUR DREAM PROPERTY IN VASAI–VIRAR', heroDescription: 'Discover the right property for your family, lifestyle and investment with Vasai Realtors.', phone: '+917774012351', email: 'vasairealtors18@gmail.com', instagram: 'https://www.instagram.com/vasairealtors/', facebook: 'https://www.facebook.com/profile.php?id=61585277459401', youtube: 'https://www.youtube.com/@VasaiRealtors', linkedin: 'https://www.linkedin.com/company/vasai-realtors/', brokerBuy: 0, brokerSell: 0, brokerRent: 0 };
