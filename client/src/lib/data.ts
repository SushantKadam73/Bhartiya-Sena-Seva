// This file can be used for any static data or utility functions
// that don't require server-side storage

export const APP_NAME = "Bhartiya Sena Seva";
export const APP_DESCRIPTION = "Supporting Our Armed Forces";

export const CONTACT_INFO = {
  email: "info@bharatiyasenaseva.org",
  phone: "+91-XXX-XXX-XXXX",
  address: "New Delhi, India",
};

export const SOCIAL_LINKS = {
  twitter: "https://twitter.com/bharatiyasenaseva",
  facebook: "https://facebook.com/bharatiyasenaseva", 
  linkedin: "https://linkedin.com/company/bharatiyasenaseva",
};

// Utility function to format currency
export const formatCurrency = (amount: number): string => {
  if (amount >= 10000000) {
    return `₹${(amount / 10000000).toFixed(1)} Cr`;
  } else if (amount >= 100000) {
    return `₹${(amount / 100000).toFixed(1)} Lakh`;
  } else if (amount >= 1000) {
    return `₹${(amount / 1000).toFixed(1)}K`;
  }
  return `₹${amount}`;
};

// Utility function to format numbers with Indian numbering system
export const formatNumber = (num: number): string => {
  return num.toLocaleString("en-IN");
};
