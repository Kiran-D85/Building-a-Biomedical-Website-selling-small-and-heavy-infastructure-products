const Product = require('../models/Product');

exports.seedDatabase = async (req, res) => {
  try {
    await Product.deleteMany({});

    const seedData = [
      {
        _id: '6523a9b1c4f2e8d3a1b2c3d1',
        name: 'Medical Grade Nitrile Gloves (Box/100)',
        description: 'Premium powder-free, textured nitrile exam gloves offering superior puncture resistance and tactile sensitivity for clinical use.',
        price: 20,
        category: 'consumables',
        inStock: true
      },
      {
        _id: '6523a9b1c4f2e8d3a1b2c3d2',
        name: 'Pulse Oximeter Pro',
        description: 'Portable fingertip oximeter with a bright OLED display for rapid and accurate blood oxygen saturation and pulse rate checks.',
        price: 25,
        category: 'devices',
        inStock: true
      },
      {
        _id: '6523a9b1c4f2e8d3a1b2c3d3',
        name: 'Sterilized Pipette Tips',
        description: 'DNase/RNase-free tips, box of 1000 for high precision laboratory fluid handling.',
        price: 120,
        category: 'consumables',
        inStock: true
      },
      {
        _id: '6523a9b1c4f2e8d3a1b2c3d4',
        name: '1.5T MRI Diagnostic Suite',
        description: 'A state-of-the-art 1.5 Tesla magnetic resonance imaging system featuring AI-driven image reconstruction.',
        price: 1500000, 
        category: 'diagnostic',
        inStock: true
      },
      {
        _id: '6523a9b1c4f2e8d3a1b2c3d5',
        name: 'Automated Hematology Analyzer',
        description: 'Automated 5-part differential blood analyzer designed for high-throughput clinical laboratories.',
        price: 75000,
        category: 'diagnostic',
        inStock: true
      },
      {
        _id: '6523a9b1c4f2e8d3a1b2c3d6',
        name: 'Intensive Care Ventilator',
        description: 'Smart-lung ventilation for neonatal and adult ICU, featuring adaptive support ventilation.',
        price: 35000,
        category: 'devices',
        inStock: true
      }
    ];

    await Product.insertMany(seedData);

    res.status(200).json({ 
      message: '✅ Database successfully synchronized with frontend catalog!', 
      data: seedData 
    });

  } catch (error) {
    console.error("Seeding Error:", error);
    res.status(500).json({ error: 'Failed to seed database.' });
  }
};