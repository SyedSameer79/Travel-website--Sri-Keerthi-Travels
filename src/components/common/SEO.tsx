import React, { useEffect } from 'react';

interface SEOProps {
  title?: string;
  description?: string;
  keywords?: string;
}

export const SEO: React.FC<SEOProps> = ({
  title = 'Sri Keerthi Travels | Tirupati Car Rentals, Tempo Travellers & Tours',
  description = 'Sri Keerthi Tours & Travels Tirupati — Premium car rentals, Innova Crysta, 12 to 26-seater Tempo Travellers, and curated South India tour packages. Experienced chauffeurs, transparent offline pricing.',
  keywords = 'Sri Keerthi Travels, Tirupati Car Rentals, Tempo Traveller Tirupati, Tirumala Darshan Cab, Somu Travels Tirupati',
}) => {
  useEffect(() => {
    document.title = title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', description);
    }
    const metaKeywords = document.querySelector('meta[name="keywords"]');
    if (metaKeywords) {
      metaKeywords.setAttribute('content', keywords);
    }
  }, [title, description, keywords]);

  return null;
};
