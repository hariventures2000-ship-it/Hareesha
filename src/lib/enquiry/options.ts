export const projectTypes = ["Website", "Mobile app", "Custom software", "E-commerce", "UI/UX and product design", "Cloud and API integration", "Maintenance and optimization", "Not sure yet"] as const;
export const budgets = ["Under ₹2 lakh (under US$2,500)", "₹2 to 5 lakh (US$2,500 to 6,000)", "₹5 to 15 lakh (US$6,000 to 18,000)", "₹15 to 40 lakh (US$18,000 to 48,000)", "Over ₹40 lakh (over US$48,000)", "Not decided yet"] as const;
export const timelines = ["Within a month", "1 to 3 months", "3 to 6 months", "More than 6 months", "Flexible"] as const;
export const industries = ["Retail", "Healthcare", "Education", "Hospitality", "Manufacturing", "Logistics", "Finance", "Real estate", "Professional services", "Non-profit", "Technology", "Other"] as const;
export const platforms = ["Web", "Android", "iOS", "Tablet", "Desktop", "In-store screen"] as const;
export const featureOptions = ["User accounts", "Online payments", "Booking and scheduling", "Search and filters", "Content editing", "Notifications", "Reports and dashboards", "Maps and location", "Messaging", "File uploads", "Multiple languages", "Works offline"] as const;
export const integrationOptions = ["Payment gateway", "Accounting software", "CRM", "WhatsApp or SMS", "Email marketing", "Shipping", "Maps", "Existing database", "None yet"] as const;

export const UPLOAD = { maxFiles: 3, maxTotal: 4 * 1024 * 1024, accept: ".pdf,.png,.jpg,.jpeg,.webp", label: "PDF, PNG, JPG or WebP. Up to 3 files, 4 MB in total." };
