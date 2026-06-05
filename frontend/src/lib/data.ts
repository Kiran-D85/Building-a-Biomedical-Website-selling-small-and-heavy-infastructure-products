import { Activity, Microscope, FlaskConical } from 'lucide-react';

// --- 1. TYPES & INTERFACES ---
export interface ProductOption { name: string; values: string[]; }

export interface Product {
  id: string; name: string; category: string; image: string; description: string;
  price?: number; orderType: 'DIRECT' | 'QUOTE'; features?: string[]; 
  specifications?: Record<string, string>; options?: ProductOption[]; colorImages?: Record<string, string>;
}

export interface BlogPost {
  id: string; title: string; category: string; image: string; excerpt: string;
}

// UPGRADED CASE STUDY INTERFACE
export interface CaseStudy {
  id: string; title: string; client: string; image: string; summary: string;
  challenge: string; solution: string; results: string[]; metrics: Record<string, string>;
}

export const categories = [
  { id: 'all', name: 'All Products', icon: Activity },
  { id: 'diagnostic', name: 'Diagnostic Equipment', icon: Microscope },
  { id: 'consumables', name: 'Lab Consumables', icon: FlaskConical },
  { id: 'devices', name: 'Biomedical Devices', icon: Activity },
];

// --- 3. PRODUCTS ---
export const products: Product[] = [
  {
    id: '6523a9b1c4f2e8d3a1b2c3d1', 
    name: 'Medical Grade Nitrile Gloves (Box/100)', 
    category: 'consumables',
    price: 20, 
    orderType: 'DIRECT',
    image: 'https://images.pexels.com/photos/4167544/pexels-photo-4167544.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Premium powder-free, textured nitrile exam gloves offering superior puncture resistance and tactile sensitivity for clinical use.',
    options: [
      { name: 'Size', values: ['Small', 'Medium', 'Large', 'Extra Large'] },
      { name: 'Color', values: ['Medical Blue'] }
    ]
  },
  {
    id: '6523a9b1c4f2e8d3a1b2c3d2', 
    name: 'Pulse Oximeter Pro', 
    category: 'devices',
    price: 25, 
    orderType: 'DIRECT',
    image: 'https://images.unsplash.com/photo-1583324113626-70df0f4deaab?w=800&q=80', // Medical device
    description: 'Portable fingertip oximeter with a bright OLED display for rapid and accurate blood oxygen saturation and pulse rate checks.',
    options: [
      { name: 'Display Type', values: ['Standard LED', 'High-Contrast OLED'] },
      { name: 'Pediatric Sensor', values: ['Not Included', 'Include Pediatric Probe'] }
    ]
  },
  {
    id: '6523a9b1c4f2e8d3a1b2c3d3', 
    name: 'Sterilized Pipette Tips', 
    category: 'consumables',
    price: 120, 
    orderType: 'DIRECT',
    image: 'https://images.unsplash.com/photo-1579154204601-01588f351e67?w=800&q=80', // Lab equipment
    description: 'DNase/RNase-free tips, box of 1000 for high precision laboratory fluid handling.',
    options: [
      { name: 'Volume Capacity', values: ['10 μL', '200 μL', '1000 μL'] },
      { name: 'Filter Type', values: ['Standard (No Filter)', 'Aerosol Barrier Filter'] }
    ]
  },
  {
    id: '6523a9b1c4f2e8d3a1b2c3d4', 
    name: '1.5T MRI Diagnostic Suite', 
    category: 'diagnostic',
    orderType: 'QUOTE',
    image: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?w=800&q=80', // Hospital MRI setting
    description: 'A state-of-the-art 1.5 Tesla magnetic resonance imaging system featuring AI-driven image reconstruction.',
    options: [
      { name: 'Software Package', values: ['Standard Clinical', 'Advanced Neuro', 'Cardiovascular Suite'] },
      { name: 'Service Warranty', values: ['1-Year Standard', '3-Year Comprehensive', '5-Year Platinum'] }
    ]
  },
  {
    id: '6523a9b1c4f2e8d3a1b2c3d5', 
    name: 'Automated Hematology Analyzer', 
    category: 'diagnostic',
    orderType: 'QUOTE',
    image: 'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=800&q=80',
    description: 'Automated 5-part differential blood analyzer designed for high-throughput clinical laboratories.',
    options: [
      { name: 'Throughput Capacity', values: ['60 Samples / Hour', '120 Samples / Hour'] },
      { name: 'Auto-Loader Size', values: ['Standard 50-Tube', 'Extended 100-Tube'] }
    ]
  },
  {
    id: '6523a9b1c4f2e8d3a1b2c3d6', 
    name: 'Intensive Care Ventilator', 
    category: 'devices',
    orderType: 'QUOTE',
    image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=800&q=80', // Hospital ICU setting
    description: 'Smart-lung ventilation for neonatal and adult ICU, featuring adaptive support ventilation.',
    options: [
      { name: 'Patient Module', values: ['Adult / Pediatric', 'Neonatal Included (Complete)'] },
      { name: 'Battery Backup', values: ['Standard 2-Hour', 'Extended 4-Hour'] }
    ]
  }
];

// --- 4. BLOG POSTS ---
export const blogPosts: BlogPost[] = [
  { id: '1', title: 'Advances in Digital Diagnostic Equipment', category: 'Technology', image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800', excerpt: 'Exploring the latest innovations in digital diagnostic technology and their impact on patient care.' },
  { id: '2', title: 'Laboratory Safety Best Practices', category: 'Safety', image: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?w=800', excerpt: 'Essential guidelines for maintaining a safe and efficient laboratory environment.' },
  { id: '3', title: 'The Future of Biomedical Devices', category: 'Innovation', image: 'https://images.unsplash.com/photo-1579154204601-01588f351e67?w=800', excerpt: 'How AI and IoT are transforming biomedical device capabilities and patient outcomes.' },
];

// --- 5. UPGRADED CASE STUDIES ---
export const caseStudies: CaseStudy[] = [
  {
    id: '1', 
    title: 'Hospital Digital Transformation', 
    client: 'Metropolitan General Hospital',
    image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=1600&h=900&fit=crop',
    summary: 'Complete digital diagnostic equipment upgrade for a 500-bed facility.',
    challenge: 'Metropolitan General Hospital was operating with legacy diagnostic equipment that required frequent maintenance, leading to significant machine downtime. This bottleneck resulted in delayed patient diagnoses, an overwhelmed radiology department, and excessive operational costs due to emergency repairs.',
    solution: 'VRS Biomedical Solutions orchestrated a complete digital overhaul. We installed two state-of-the-art 1.5T MRI Suites, five Digital X-Ray Systems, and implemented a centralized, cloud-connected monitoring hub. Our team provided end-to-end installation, staff training, and established a 24/7 preventative maintenance protocol.',
    results: ['50% faster diagnosis time', '30% cost reduction in maintenance', '95% patient satisfaction rating', 'Zero unplanned downtime in 12 months'],
    metrics: { 'Beds Impacted': '500+', 'Equipment Installed': '24 Units', 'Project Duration': '6 Months' }
  },
  {
    id: '2', 
    title: 'Research Lab Equipment Modernization', 
    client: 'BioTech Research Institute',
    image: 'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=1600&h=900&fit=crop',
    summary: 'Comprehensive laboratory consumables and equipment supply chain optimization.',
    challenge: 'The BioTech Research Institute was struggling with inconsistent supply chains for critical laboratory consumables, causing delays in high-priority clinical trials. Furthermore, their aging centrifuges and tissue processors lacked the precision required for their new genomic studies.',
    solution: 'We deployed a Hybrid Procurement Model. We automated their daily consumable replenishments (pipette tips, nitrile gloves, tubes) through our direct-order portal, ensuring a steady supply. Simultaneously, we consulted on and installed high-throughput Automated Hematology Analyzers and programmable centrifuges to elevate their research capabilities.',
    results: ['40% increase in daily sample processing', '25% reduction in consumable waste', 'ISO 9001 certification achieved', 'Uninterrupted clinical trial timelines'],
    metrics: { 'Researchers Supported': '120', 'Automated Replenishment': 'Weekly', 'Accuracy Improvement': '+18%' }
  },
];