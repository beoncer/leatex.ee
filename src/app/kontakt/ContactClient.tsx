'use client'

import React, { useState, useEffect } from "react";
import { supabase } from "@/lib/supabase";
import Breadcrumb from "@/components/ui/Breadcrumb";
import LocalBusinessSchema from "@/components/seo/LocalBusinessSchema";

// Icon components for contact info
const MailIcon = () => (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
  </svg>
);

const PhoneIcon = () => (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
  </svg>
);

const MapPinIcon = () => (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
  </svg>
);

const Contact = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  // Dynamic content state
  const [header, setHeader] = useState("");
  const [headerHighlight, setHeaderHighlight] = useState("");
  const [description, setDescription] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [formTitle, setFormTitle] = useState("");
  const [mapUrl, setMapUrl] = useState("");
  
  // Form state
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [errors, setErrors] = useState<{[key: string]: string}>({});
  const [successMessage, setSuccessMessage] = useState("");

  // Fetch dynamic content
  useEffect(() => {
    const fetchContent = async () => {
      const { data } = await supabase
        .from("website_content")
        .select("key, value")
        .eq("page", "contact");
      if (data) {
        setHeader(data.find((row: any) => row.key === "contact_header")?.value || "");
        setHeaderHighlight(data.find((row: any) => row.key === "contact_header_highlight")?.value || "");
        setDescription(data.find((row: any) => row.key === "contact_description")?.value || "");
        setEmail(data.find((row: any) => row.key === "contact_email")?.value || "");
        setPhone(data.find((row: any) => row.key === "contact_phone")?.value || "");
        setAddress(data.find((row: any) => row.key === "contact_address")?.value || "");
        setFormTitle(data.find((row: any) => row.key === "contact_form_title")?.value || "");
        setMapUrl(data.find((row: any) => row.key === "contact_map_url")?.value || "");
      }
    };
    fetchContent();
  }, []);

  // Form validation
  const validateForm = () => {
    const newErrors: {[key: string]: string} = {};
    
    if (!formData.name || formData.name.length < 2) {
      newErrors.name = "Nimi peab olema vähemalt 2 tähemärki pikk.";
    }
    
    if (!formData.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Palun sisestage korrektne e-posti aadress.";
    }
    
    if (!formData.phone || formData.phone.length < 5) {
      newErrors.phone = "Palun sisestage korrektne telefoninumber.";
    }
    
    if (!formData.message || formData.message.length < 10) {
      newErrors.message = "Sõnum peab olema vähemalt 10 tähemärki pikk.";
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle form input changes
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ""
      }));
    }
  };

  // Handle form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }
    
    setIsSubmitting(true);
    
    try {
      const response = await fetch('/api/inquiry', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          type: 'contact',
          ...formData,
          sourcePage: window.location.href
        }),
      });
      
      const result = await response.json();
      
      if (result.success) {
        setSuccessMessage("Sõnum saadetud! Täname teiega ühenduse võtmise eest. Vastame teile peagi.");
        setFormData({
          name: "",
          email: "",
          phone: "",
          message: "",
        });
        
        // Clear success message after 5 seconds
        setTimeout(() => {
          setSuccessMessage("");
        }, 5000);
      } else {
        throw new Error(result.error || 'Failed to send message');
      }
    } catch (error) {
      console.error('Error sending message:', error);
      console.error('Response error:', error);
      setErrors({ general: 'Sõnumi saatmine ebaõnnestus. Palun proovige uuesti.' });
    } finally {
      setIsSubmitting(false);
    }
  };
  
  return (
    <div className="bg-gray-50 min-h-screen overflow-x-hidden">
      {/* LocalBusiness Schema for contact page */}
      <LocalBusinessSchema 
        businessHours={[
          { dayOfWeek: "Monday", opens: "09:00", closes: "17:00" },
          { dayOfWeek: "Tuesday", opens: "09:00", closes: "17:00" },
          { dayOfWeek: "Wednesday", opens: "09:00", closes: "17:00" },
          { dayOfWeek: "Thursday", opens: "09:00", closes: "17:00" },
          { dayOfWeek: "Friday", opens: "09:00", closes: "17:00" }
        ]}
        serviceArea={[
          {
            "@type": "GeoCircle",
            "geoMidpoint": {
              "@type": "GeoCoordinates",
              "latitude": 59.418978563123666,
              "longitude": 24.540755783491555
            },
            "geoRadius": "100000"
          }
        ]}
      />
      
      {/* Breadcrumb Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4">
        <div className="mb-6">
          <Breadcrumb />
        </div>
      </div>

      {/* Hero Section - matching portfolio style */}
      <section className="py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 md:mb-16">
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-gray-900 mb-4 md:mb-6 break-words">
              {headerHighlight && header.includes(headerHighlight) ? (
                <>
                  {header.split(headerHighlight)[0]}
                  <span className="text-[#ea384c]">{headerHighlight}</span>
                  {header.split(headerHighlight)[1]}
                </>
              ) : header}
            </h1>
            <p className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed px-4 break-words">
              {description}
            </p>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            <div className="group bg-white rounded-3xl shadow-lg border border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <div className="p-8 text-center">
                <div className="w-16 h-16 bg-[#ea384c] rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-[#d32f3f] transition-colors duration-300">
                  <MailIcon />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-gray-900">E-post</h3>
                <p className="text-gray-600 break-words">{email}</p>
              </div>
            </div>
            
            <div className="group bg-white rounded-3xl shadow-lg border border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <div className="p-8 text-center">
                <div className="w-16 h-16 bg-[#ea384c] rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-[#d32f3f] transition-colors duration-300">
                  <PhoneIcon />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-gray-900">Telefon</h3>
                <p className="text-gray-600 break-words">{phone}</p>
              </div>
            </div>
            
            <div className="group bg-white rounded-3xl shadow-lg border border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <div className="p-8 text-center">
                <div className="w-16 h-16 bg-[#ea384c] rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-[#d32f3f] transition-colors duration-300">
                  <MapPinIcon />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-gray-900">Aadress</h3>
                <p className="text-gray-600 break-words">{address}</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white p-8 md:p-12 rounded-3xl shadow-xl border border-gray-100">
            <div className="text-center mb-8">
              <h2 className="text-3xl md:text-4xl font-bold mb-4 break-words text-gray-900">{formTitle}</h2>
              <div className="w-24 h-1 bg-[#ea384c] mx-auto"></div>
            </div>
            
            {successMessage && (
              <div className="mb-8 p-6 bg-green-50 border border-green-200 text-green-800 rounded-2xl text-center">
                <div className="flex items-center justify-center mb-2">
                  <svg className="w-6 h-6 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="font-semibold">Sõnum saadetud!</span>
                </div>
                <p className="text-sm">{successMessage}</p>
              </div>
            )}
            
            {errors.general && (
              <div className="mb-8 p-6 bg-red-50 border border-red-200 text-red-800 rounded-2xl text-center">
                <div className="flex items-center justify-center mb-2">
                  <svg className="w-6 h-6 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span className="font-semibold">Viga!</span>
                </div>
                <p className="text-sm">{errors.general}</p>
              </div>
            )}
            
            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <div className="space-y-2">
                  <label htmlFor="name" className="block text-sm font-semibold text-gray-700">
                    Nimi *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Teie nimi"
                    className={`w-full px-4 py-4 border-2 rounded-xl focus:ring-2 focus:ring-[#ea384c] focus:border-[#ea384c] transition-all duration-300 text-gray-900 placeholder-gray-500 ${
                      errors.name ? 'border-red-500 bg-red-50' : 'border-gray-200 hover:border-gray-300'
                    }`}
                  />
                  {errors.name && (
                    <p className="text-sm text-red-600 flex items-center">
                      <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      {errors.name}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <label htmlFor="email" className="block text-sm font-semibold text-gray-700">
                    E-post *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="teie@email.ee"
                    className={`w-full px-4 py-4 border-2 rounded-xl focus:ring-2 focus:ring-[#ea384c] focus:border-[#ea384c] transition-all duration-300 text-gray-900 placeholder-gray-500 ${
                      errors.email ? 'border-red-500 bg-red-50' : 'border-gray-200 hover:border-gray-300'
                    }`}
                  />
                  {errors.email && (
                    <p className="text-sm text-red-600 flex items-center">
                      <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="phone" className="block text-sm font-semibold text-gray-700">
                  Telefon *
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  placeholder="+372 ..."
                  className={`w-full px-4 py-4 border-2 rounded-xl focus:ring-2 focus:ring-[#ea384c] focus:border-[#ea384c] transition-all duration-300 text-gray-900 placeholder-gray-500 ${
                    errors.phone ? 'border-red-500 bg-red-50' : 'border-gray-200 hover:border-gray-300'
                  }`}
                />
                {errors.phone && (
                  <p className="text-sm text-red-600 flex items-center">
                    <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    {errors.phone}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <label htmlFor="message" className="block text-sm font-semibold text-gray-700">
                  Sõnum *
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder="Kuidas saame teid aidata?"
                  rows={6}
                  className={`w-full px-4 py-4 border-2 rounded-xl focus:ring-2 focus:ring-[#ea384c] focus:border-[#ea384c] transition-all duration-300 text-gray-900 placeholder-gray-500 resize-vertical ${
                    errors.message ? 'border-red-500 bg-red-50' : 'border-gray-200 hover:border-gray-300'
                  }`}
                />
                {errors.message && (
                  <p className="text-sm text-red-600 flex items-center">
                    <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    {errors.message}
                  </p>
                )}
              </div>

              <div className="pt-4">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-[#ea384c] hover:bg-[#d32f3f] text-white font-semibold py-4 px-8 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none text-lg"
                >
                  {isSubmitting ? (
                    <span className="flex items-center justify-center">
                      <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Saadan...
                    </span>
                  ) : (
                    "Saada sõnum"
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
      
      {/* Map Section */}
      {mapUrl && (
        <div className="w-full overflow-hidden">
          <div className="h-[300px] md:h-[400px] bg-gray-200 w-full">
            <iframe 
              src={mapUrl}
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen={true} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="leatex.ee location"
              className="w-full h-full"
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default Contact;
