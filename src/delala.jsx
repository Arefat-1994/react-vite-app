import React, { useState, useEffect } from 'react';
import { Search, Home, Car, LandPlot, Wheat, Settings, Users, Menu, X, Globe } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// Mock data
const mockListings = {
  home: {
    sale: [
      { id: 1, type: 'Commercial Building', title: 'Office Space in Bole', price: '5,000,000 ETB', location: 'Addis Ababa', img: 'https://placehold.co/600x400/4f46e5/white?text=Office' },
      { id: 2, type: 'Villa House', title: 'Luxury Villa in Yeka', price: '12,500,000 ETB', location: 'Addis Ababa', img: 'https://placehold.co/600x400/ec4899/white?text=Villa' },
      { id: 3, type: 'Apartment', title: '2-Bedroom Apartment', price: '3,200,000 ETB', location: 'Kazanchis', img: 'https://placehold.co/600x400/10b981/white?text=Apt' },
    ],
    rent: [
      { id: 4, type: 'Condominium', title: 'Modern Condo for Rent', price: '15,000 ETB/month', location: 'Gerji', img: 'https://placehold.co/600x400/f59e0b/white?text=Condo' },
      { id: 5, type: 'Normal House', title: 'Family House in Sidist Kilo', price: '8,000 ETB/month', location: 'Sidist Kilo', img: 'https://placehold.co/600x400/8b5cf6/white?text=House' },
    ]
  },
  car: {
    sale: [
      { id: 6, type: 'Trucktur', title: 'Used Trucktur 2018', price: '1,800,000 ETB', location: 'Dire Dawa', img: 'https://placehold.co/600x400/ef4444/white?text=Trucktur' },
      { id: 7, type: 'Sinotruck', title: 'Sinotruck 6x4 Tipper', price: '3,500,000 ETB', location: 'Hawassa', img: 'https://placehold.co/600x400/06b6d4/white?text=Sinotruck' },
    ],
    rent: [
      { id: 8, type: 'Home Car', title: 'Toyota Corolla for Monthly Rent', price: '25,000 ETB/month', location: 'Addis Ababa', img: 'https://placehold.co/600x400/14b8a6/white?text=Corolla' },
    ]
  },
  land: {
    sale: [
      { id: 9, type: 'Urban Land', title: '1000m² Plot in Bole', price: '4,000,000 ETB', location: 'Bole', img: 'https://placehold.co/600x400/84cc16/white?text=Land' },
    ],
    rent: [
      { id: 10, type: 'Agricultural Land', title: '5 Hectare Farm Land', price: '50,000 ETB/month', location: 'Debre Zeit', img: 'https://placehold.co/600x400/22c55e/white?text=Farm' },
    ]
  },
  grain: {
    sale: [
      { id: 11, type: 'Teff', title: 'Premium White Teff', price: '1,200 ETB/50kg', location: 'Debre Berhan', img: 'https://placehold.co/600x400/f97316/white?text=Teff' },
      { id: 12, type: 'Wheat', title: 'Hard Wheat Grain', price: '850 ETB/50kg', location: 'Arerti', img: 'https://placehold.co/600x400/eab308/white?text=Wheat' },
    ]
  },
  machine: {
    sale: [
      { id: 13, type: 'Tractor', title: 'John Deere Tractor', price: '2,200,000 ETB', location: 'Adama', img: 'https://placehold.co/600x400/0891b2/white?text=Tractor' },
    ],
    rent: [
      { id: 14, type: 'Generator', title: '10kVA Diesel Generator', price: '1,500 ETB/day', location: 'Mekelle', img: 'https://placehold.co/600x400/7e22ce/white?text=Gen' },
    ]
  },
  cattle: [
    { id: 15, type: 'Cattle', title: 'Healthy Boran Bull', price: '85,000 ETB', location: 'Bale', img: 'https://placehold.co/600x400/be185d/white?text=Bull' },
    { id: 16, type: 'Goat', title: '5 Purebred Somali Goats', price: '25,000 ETB', location: 'Jijiga', img: 'https://placehold.co/600x400/dc2626/white?text=Goat' },
  ],
  other: [
    { id: 17, type: 'Wood', title: 'Hardwood Timber - 100 pieces', price: '150,000 ETB', location: 'Jimma', img: 'https://placehold.co/600x400/92400e/white?text=Wood' },
  ]
};

const DELALAApp = () => {
  const [language, setLanguage] = useState('en');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState('home');
  const [activeSub, setActiveSub] = useState('sale'); // sale/rent
  const [searchQuery, setSearchQuery] = useState('');

  const t = (key) => {
    const translations = {
      en: {
        home: 'Home',
        car: 'Car',
        land: 'Land',
        grain: 'Grain',
        machine: 'Machine',
        cattle: 'Cattle',
        other: 'Other',
        sale: 'Sale',
        rent: 'Rent',
        login: 'Login with Fayda',
        register: 'Register',
        search: 'Search listings...',
        delala: 'DELALA',
        advertise: 'Advertise',
        commercial: 'Commercial Building',
        villa: 'Villa House',
        apartment: 'Apartment',
        condominium: 'Condominium',
        normalHouse: 'Normal House',
        trucktur: 'Trucktur',
        sinotruck: 'Sinotruck',
        fsr: 'FSR',
        isuzu: 'ISUZU',
        public: 'Public',
        homeCar: 'Home Car',
        small: 'Small',
        urbanLand: 'Urban Land',
        agriculturalLand: 'Agricultural Land',
        teff: 'Teff',
        wheat: 'Wheat',
        maize: 'Maize',
        tractor: 'Tractor',
        generator: 'Generator',
        cattle: 'Cattle',
        goat: 'Goat',
        wood: 'Wood',
        ethiopia: 'Ethiopia'
      },
      am: {
        home: 'ቤት',
        car: 'መኪና',
        land: 'መሬት',
        grain: 'ድርሃ',
        machine: 'ማሽን',
        cattle: 'ቁርሻ',
        other: 'ሌላ',
        sale: 'ግዢ',
        rent: 'ከርቻ',
        login: 'ፌዳ ከተጠቀሙ ይግቡ',
        register: 'ተመዝግብ',
        search: 'ማስታወቂያ ይፈልጉ...',
        delala: 'ደላላ',
        advertise: 'ማስታወቂያ',
        commercial: 'ንግድ ሕንፃ',
        villa: 'ቪላ ቤት',
        apartment: 'አፓርትመንት',
        condominium: 'ኮንዶሚኒየም',
        normalHouse: 'መደበኛ ቤት',
        trucktur: 'ጣጣ',
        sinotruck: 'ሳይኖትራክ',
        fsr: 'ኤፍኤስአር',
        isuzu: 'ኢሱዙ',
        public: 'ግልጽ',
        homeCar: 'ቤተሰብ መኪና',
        small: 'ትንሽ',
        urbanLand: 'ከተማ መሬት',
        agriculturalLand: 'የግብር መሬት',
        teff: 'ጤፍ',
        wheat: 'ሣንጣ',
        maize: 'በዳ',
        tractor: 'ትራክተር',
        generator: 'ጀኔሬተር',
        cattle: 'አበባ',
        goat: 'በግ',
        wood: 'እቃ ድንጋይ',
        ethiopia: 'ኢትዮጵያ'
      }
    };
    return translations[language][key] || key;
  };

  const categories = [
    { id: 'home', label: t('home'), icon: Home },
    { id: 'car', label: t('car'), icon: Car },
    { id: 'land', label: t('land'), icon: LandPlot },
    { id: 'grain', label: t('grain'), icon: Wheat },
    { id: 'machine', label: t('machine'), icon: Settings },
    { id: 'cattle', label: t('cattle'), icon: Users },
    { id: 'other', label: t('other'), icon: Settings },
  ];

  const getSubOptions = (cat) => {
    switch(cat) {
      case 'home': return [
        { id: 'commercial', label: t('commercial') },
        { id: 'villa', label: t('villa') },
        { id: 'apartment', label: t('apartment') },
        { id: 'condominium', label: t('condominium') },
        { id: 'normalHouse', label: t('normalHouse') },
      ];
      case 'car': return [
        { id: 'trucktur', label: t('trucktur') },
        { id: 'sinotruck', label: t('sinotruck') },
        { id: 'fsr', label: t('fsr') },
        { id: 'isuzu', label: t('isuzu') },
        { id: 'public', label: t('public') },
        { id: 'homeCar', label: t('homeCar') },
        { id: 'small', label: t('small') },
      ];
      case 'land': return [
        { id: 'urbanLand', label: t('urbanLand') },
        { id: 'agriculturalLand', label: t('agriculturalLand') },
      ];
      case 'grain': return [
        { id: 'teff', label: t('teff') },
        { id: 'wheat', label: t('wheat') },
        { id: 'maize', label: t('maize') },
      ];
      case 'machine': return [
        { id: 'tractor', label: t('tractor') },
        { id: 'generator', label: t('generator') },
      ];
      case 'cattle': return [
        { id: 'cattle', label: t('cattle') },
        { id: 'goat', label: t('goat') },
      ];
      case 'other': return [
        { id: 'wood', label: t('wood') },
      ];
      default: return [];
    }
  };

  const getListingData = () => {
    if (activeCategory === 'grain') {
      return mockListings.grain.sale;
    } else if (activeCategory === 'cattle') {
      return mockListings.cattle;
    } else if (activeCategory === 'other') {
      return mockListings.other;
    } else {
      return mockListings[activeCategory]?.[activeSub] || [];
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="bg-indigo-600 w-10 h-10 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">D</span>
            </div>
            <h1 className="text-2xl font-bold text-gray-900">{t('delala')}</h1>
            <span className="text-sm text-gray-500 hidden md:inline">({t('advertise')})</span>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center space-x-6">
            {categories.map(cat => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`flex items-center space-x-1 px-3 py-2 rounded-lg transition-colors ${
                  activeCategory === cat.id 
                    ? 'bg-indigo-100 text-indigo-700 font-medium' 
                    : 'text-gray-600 hover:text-indigo-600'
                }`}
              >
                <cat.icon className="w-4 h-4" />
                <span>{cat.label}</span>
              </button>
            ))}
          </nav>

          <div className="flex items-center space-x-4">
            {/* Language Toggle */}
            <button
              onClick={() => setLanguage(language === 'en' ? 'am' : 'en')}
              className="flex items-center space-x-1 text-gray-600 hover:text-indigo-600"
            >
              <Globe className="w-4 h-4" />
              <span className="text-sm font-medium">{language === 'en' ? 'EN' : 'AM'}</span>
            </button>

            {/* Auth Buttons */}
            <button className="hidden md:block text-indigo-600 hover:text-indigo-800 font-medium">
              {t('register')}
            </button>
            <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
              {t('login')}
            </button>

            {/* Mobile Menu Button */}
            <button 
              className="md:hidden text-gray-600"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-white border-t"
            >
              <div className="container mx-auto px-4 py-3 flex flex-col space-y-2">
                {categories.map(cat => (
                  <button
                    key={cat.id}
                    onClick={() => {
                      setActiveCategory(cat.id);
                      setMobileMenuOpen(false);
                    }}
                    className={`flex items-center space-x-2 px-3 py-2 rounded-lg text-left ${
                      activeCategory === cat.id 
                        ? 'bg-indigo-50 text-indigo-700 font-medium' 
                        : 'text-gray-600'
                    }`}
                  >
                    <cat.icon className="w-4 h-4" />
                    <span>{cat.label}</span>
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Sub-navigation & Search */}
      <div className="bg-white border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
            {/* Category Filters */}
            <div className="flex flex-wrap gap-2">
              {activeCategory === 'home' || activeCategory === 'car' || activeCategory === 'land' || activeCategory === 'machine' ? (
                <>
                  <button
                    onClick={() => setActiveSub('sale')}
                    className={`px-4 py-2 rounded-lg text-sm font-medium ${
                      activeSub === 'sale'
                        ? 'bg-green-100 text-green-700'
                        : 'text-gray-600 hover:bg-gray-100'
                    }`}
                  >
                    {t('sale')}
                  </button>
                  <button
                    onClick={() => setActiveSub('rent')}
                    className={`px-4 py-2 rounded-lg text-sm font-medium ${
                      activeSub === 'rent'
                        ? 'bg-blue-100 text-blue-700'
                        : 'text-gray-600 hover:bg-gray-100'
                    }`}
                  >
                    {t('rent')}
                  </button>
                </>
              ) : null}

              {/* Type Filters */}
              <div className="flex flex-wrap gap-1">
                {getSubOptions(activeCategory).map(opt => (
                  <button
                    key={opt.id}
                    className="px-3 py-1.5 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded text-xs font-medium"
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Search */}
            <div className="relative w-full md:w-96">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t('search')}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-gray-900">
            {categories.find(c => c.id === activeCategory)?.label} 
            {activeCategory !== 'grain' && activeCategory !== 'cattle' && activeCategory !== 'other' && ` - ${t(activeSub)}`}
          </h2>
          <p className="text-gray-600 mt-1">
            {getListingData().length} {t('advertise')} {t('ethiopia')}
          </p>
        </div>

        {/* Listings Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {getListingData().map(item => (
            <motion.div
              key={item.id}
              whileHover={{ y: -5 }}
              className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-200 hover:shadow-lg transition-shadow"
            >
              <div className="h-48 overflow-hidden">
                <img 
                  src={item.img} 
                  alt={item.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-4">
                <div className="flex justify-between items-start">
                  <span className="text-xs font-medium px-2 py-1 bg-indigo-100 text-indigo-700 rounded">
                    {item.type}
                  </span>
                  <span className="text-lg font-bold text-green-600">
                    {item.price}
                  </span>
                </div>
                <h3 className="font-semibold text-gray-900 mt-2 line-clamp-2">
                  {item.title}
                </h3>
                <p className="text-gray-500 text-sm mt-1 flex items-center">
                  <span className="truncate">{item.location}</span>
                </p>
                <button className="mt-3 w-full bg-indigo-600 hover:bg-indigo-700 text-white py-2 rounded-lg text-sm font-medium transition-colors">
                  View Details
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {getListingData().length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-400 mb-4">No listings found</div>
            <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2 rounded-lg">
              Post Your Ad
            </button>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 mt-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="bg-indigo-600 w-8 h-8 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold">D</span>
                </div>
                <h3 className="text-xl font-bold">{t('delala')}</h3>
              </div>
              <p className="text-gray-400">
                Ethiopia's largest marketplace for homes, cars, land, and more.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Categories</h4>
              <ul className="space-y-2 text-gray-400">
                {categories.map(cat => (
                  <li key={cat.id} className="hover:text-white cursor-pointer">
                    {cat.label}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-gray-400">
                <li className="hover:text-white cursor-pointer">Help Center</li>
                <li className="hover:text-white cursor-pointer">Safety Tips</li>
                <li className="hover:text-white cursor-pointer">Contact Us</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Download App</h4>
              <div className="flex space-x-2">
                <div className="bg-gray-800 px-3 py-2 rounded text-sm">App Store</div>
                <div className="bg-gray-800 px-3 py-2 rounded text-sm">Google Play</div>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-500 text-sm">
            © 2025 DELALA. All rights reserved. Made in Ethiopia.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default DELALAApp;
