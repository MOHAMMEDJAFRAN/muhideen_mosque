'use client'
import { useState, useEffect } from "react";
import Image from "next/image";

export default function DonationAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [donationAmount, setDonationAmount] = useState(0);
  const [customAmount, setCustomAmount] = useState("");
  const [donationType, setDonationType] = useState("General Donation");
  const [isProcessing, setIsProcessing] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [cardType, setCardType] = useState("");
  const [errors, setErrors] = useState({});
  
  const [donationDetails, setDonationDetails] = useState({
    cardNumber: "",
    expiryDate: "",
    cvv: "",
    cardHolderName: "",
    name: "",
    email: "",
    phone: "",
    countryCode: "+94",
    age: "",
    gender: ""
  });

  const donationTypes = [
    "General Donation",
    "Baitul Zakat",
    "Baitul Mal Fund", 
    "Sadaqah Contribution",
    "Mosque maintenance",
    "Monthly contribution"
  ];

  const presetAmounts = [50, 100, 500, 1000, 2500, 5000];
  const genders = ["Male", "Female"];

  // Country codes for phone numbers
  const countryCodes = [
    { code: "+92", country: "Pakistan", flag: "🇵🇰" },
    { code: "+94", country: "Sri Lanka", flag: "🇱🇰" },
    { code: "+1", country: "USA", flag: "🇺🇸" },
    { code: "+44", country: "UK", flag: "🇬🇧" },
    { code: "+91", country: "India", flag: "🇮🇳" },
    { code: "+971", country: "UAE", flag: "🇦🇪" },
    { code: "+966", country: "Saudi Arabia", flag: "🇸🇦" },
    { code: "+973", country: "Bahrain", flag: "🇧🇭" },
    { code: "+974", country: "Qatar", flag: "🇶🇦" },
    { code: "+965", country: "Kuwait", flag: "🇰🇼" },
    { code: "+968", country: "Oman", flag: "🇴🇲" }
  ];

  // Updated Progress steps with new labels
  const progressSteps = [
    { step: 1, title: "Amount", description: "Choose type & amount" },
    { step: 2, title: "Your Details", description: "Your information" },
    { step: 3, title: "Card Details", description: "Payment information" },
    { step: 4, title: "Confirmation", description: "Review & complete" }
  ];

  // Detect card type based on card number
  const detectCardType = (number) => {
    const cleaned = number.replace(/\s/g, '');
    if (/^4/.test(cleaned)) return "visa";
    if (/^5[1-5]/.test(cleaned)) return "mastercard";
    return "";
  };

  const resetForm = () => {
    setCurrentStep(0);
    setDonationAmount(0);
    setCustomAmount("");
    setDonationType("General Donation");
    setDonationDetails({
      cardNumber: "",
      expiryDate: "",
      cvv: "",
      cardHolderName: "",
      name: "",
      email: "",
      phone: "",
      countryCode: "+94",
      age: "",
      gender: ""
    });
    setCardType("");
    setErrors({});
    setShowSuccess(false);
    setIsProcessing(false);
  };

  // Handle donation amount selection (same as Quick Donation)
  const handleDonation = (amount) => {
    setDonationAmount(amount);
    setCustomAmount(amount.toString());
  };

  // Handle custom amount input (same as Quick Donation)
  const handleCustomAmountChange = (e) => {
    const value = e.target.value;
    setCustomAmount(value);
    
    // If custom amount is empty or invalid, reset donation amount
    if (!value || parseFloat(value) <= 0) {
      setDonationAmount(0);
    } else {
      setDonationAmount(parseFloat(value));
    }
    
    // Clear amount error when user types
    if (errors.amount) {
      setErrors(prev => ({ ...prev, amount: "" }));
    }
  };

  // Handle custom amount on blur
  const handleCustomAmountBlur = () => {
    if (customAmount && parseFloat(customAmount) > 0) {
      setDonationAmount(parseFloat(customAmount));
    } else {
      setDonationAmount(0);
      setCustomAmount("");
    }
  };

  // Clear selected preset amount when custom amount is being entered
  const handleCustomAmountFocus = () => {
    // Don't clear donationAmount here to maintain validation
    // The amount will be updated when user enters a valid custom amount
  };

  // Button activation function (same as Quick Donation)
  const isDonateButtonDisabled = () => {
    return !donationAmount || donationAmount <= 0 || isProcessing;
  };

  const validateStep1 = () => {
    const newErrors = {};
    if (!donationType) newErrors.donationType = "Please select donation type";
    if (!donationAmount || donationAmount <= 0) newErrors.amount = "Please enter valid amount";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validateStep2 = () => {
    const newErrors = {};
    
    if (!donationDetails.name.trim()) {
      newErrors.name = "Full name is required";
    }
    
    if (!donationDetails.phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (donationDetails.phone.replace(/\D/g, '').length !== 9) {
      newErrors.phone = "Phone number must be 9 digits";
    }
    
    if (!donationDetails.age.trim()) {
      newErrors.age = "Age is required";
    } else if (parseInt(donationDetails.age) < 1 || parseInt(donationDetails.age) > 120) {
      newErrors.age = "Please enter valid age";
    }
    
    if (!donationDetails.gender.trim()) {
      newErrors.gender = "Gender is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validateStep3 = () => {
    const newErrors = {};
    
    if (!donationDetails.cardNumber.trim()) {
      newErrors.cardNumber = "Card number is required";
    } else if (donationDetails.cardNumber.replace(/\s/g, '').length !== 16) {
      newErrors.cardNumber = "Card number must be 16 digits";
    } else if (!cardType) {
      newErrors.cardNumber = "Only Visa and MasterCard accepted";
    }
    
    if (!donationDetails.expiryDate.trim()) {
      newErrors.expiryDate = "Expiry date is required";
    } else {
      const [month, year] = donationDetails.expiryDate.split('/');
      if (!month || !year || month.length !== 2 || year.length !== 2) {
        newErrors.expiryDate = "Use MM/YY format";
      } else {
        const currentDate = new Date();
        const currentYear = currentDate.getFullYear() % 100;
        const currentMonth = currentDate.getMonth() + 1;
        
        if (parseInt(month) < 1 || parseInt(month) > 12) {
          newErrors.expiryDate = "Invalid month";
        } else if (parseInt(year) < currentYear || (parseInt(year) === currentYear && parseInt(month) < currentMonth)) {
          newErrors.expiryDate = "Card has expired";
        }
      }
    }
    
    if (!donationDetails.cvv.trim()) {
      newErrors.cvv = "CVV is required";
    } else if (donationDetails.cvv.length !== 3) {
      newErrors.cvv = "CVV must be 3 digits";
    }

    if (!donationDetails.cardHolderName.trim()) {
      newErrors.cardHolderName = "Cardholder name is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNextStep = () => {
    if (currentStep === 0 && validateStep1()) {
      setCurrentStep(1);
    } else if (currentStep === 1 && validateStep2()) {
      setCurrentStep(2);
    } else if (currentStep === 2 && validateStep3()) {
      setCurrentStep(3);
    }
  };

  const handlePrevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: "" }));
    }
    
    // Format card number with spaces and detect card type
    if (name === "cardNumber") {
      const formattedValue = value.replace(/\s/g, '').replace(/(\d{4})/g, '$1 ').trim();
      if (formattedValue.length <= 19) {
        setDonationDetails(prev => ({ ...prev, [name]: formattedValue }));
        
        // Detect card type
        const detectedType = detectCardType(formattedValue);
        setCardType(detectedType);
        
        // Clear card type error if valid card detected
        if (detectedType && errors.cardNumber === "Only Visa and MasterCard are accepted") {
          setErrors(prev => ({ ...prev, cardNumber: "" }));
        }
      }
      return;
    }
    
    // Format expiry date
    if (name === "expiryDate") {
      const formattedValue = value.replace(/\D/g, '').replace(/(\d{2})(\d)/, '$1/$2');
      if (formattedValue.length <= 5) {
        setDonationDetails(prev => ({ ...prev, [name]: formattedValue }));
      }
      return;
    }
    
    // Limit CVV to 3 digits
    if (name === "cvv") {
      if (value.length <= 3) {
        setDonationDetails(prev => ({ ...prev, [name]: value.replace(/\D/g, '') }));
      }
      return;
    }
    
    // Format phone number (max 9 digits for Sri Lanka)
    if (name === "phone") {
      const formattedValue = value.replace(/\D/g, '');
      if (formattedValue.length <= 9) {
        setDonationDetails(prev => ({ ...prev, [name]: formattedValue }));
      }
      return;
    }
    
    // Limit age input
    if (name === "age") {
      if (value === '' || (parseInt(value) >= 0 && parseInt(value) <= 120)) {
        setDonationDetails(prev => ({ ...prev, [name]: value }));
      }
      return;
    }
    
    setDonationDetails(prev => ({ ...prev, [name]: value }));
  };

  const handleCountryCodeChange = (e) => {
    setDonationDetails(prev => ({ ...prev, countryCode: e.target.value }));
  };

  const handleCompleteDonation = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setShowSuccess(true);
    }, 3000);
  };

  const CardLogo = ({ type }) => {
    if (type === "visa") {
      return (
        <div className="w-8 h-5 flex items-center justify-center">
          <Image src="/Vcard.png" alt="Visa" width={32} height={20} className="object-contain" />
        </div>
      );
    } else if (type === "mastercard") {
      return (
        <div className="w-8 h-5 flex items-center justify-center">
          <Image src="/Mcard.png" alt="MasterCard" width={32} height={20} className="object-contain" />
        </div>
      );
    }
    return null;
  };

  // Mobile slide-up animation
  useEffect(() => {
    if (isOpen && window.innerWidth < 768) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  return (
    <>
      {/* Floating Assistant Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 z-40 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white w-15 h-15 md:w-16 md:h-16 rounded-full shadow-2xl flex items-center justify-center transition-all duration-300 transform hover:scale-110 group"
        >
          <div className="relative ">
            {/* Assistant Icon */}
            <div className="w-15 h-15 md:w-16 md:h-16 relative">
              <Image 
                src="/assistant.png" 
                alt="Donation Assistant" 
                fill
                className="object-contain"
              />
            </div>
          </div>
          <div className="absolute -top-12 right-0 bg-white text-green-800 px-3 py-2 rounded-lg shadow-lg text-sm font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap hidden md:block">
            Make Donation
          </div>
        </button>
      )}

      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 md:hidden transition-opacity duration-300"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Donation Assistant Panel */}
      {isOpen && (
        <div className={`fixed z-50 rounded-2xl md:rounded-2xl bg-gradient-to-br from-slate-900/95 to-purple-900/90 backdrop-blur-sm border border-white/20 shadow-2xl transition-all duration-300 ${
          isMinimized 
            ? 'bottom-6 right-6 w-72 md:w-80 h-14 md:h-16' 
            : window.innerWidth < 768
            ? 'bottom-0 left-0 right-0 h-[90vh] rounded-b-none animate-slide-up'
            : 'bottom-6 right-6 w-96 h-[85vh] max-h-[700px]'
        }`}>
          
          {/* Header */}
          <div className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white p-4 md:p-4 rounded-t-2xl md:rounded-t-2xl flex items-center justify-between">
            <div className="flex items-center space-x-3">
              {/* <div className="w-8 h-8 md:w-10 md:h-10 bg-white/20 rounded-full flex items-center justify-center">
                <div className="w-8 h-8 md:w-10 md:h-10 relative">
                  <Image 
                    src="/assistant.png" 
                    alt="Donation Assistant" 
                    fill
                    className="object-contain"
                  />
                </div>
              </div> */}
              <div>
                <h3 className="font-bold text-base md:text-lg">Make Your Donation</h3>
                <div className="flex items-center gap-2 text-emerald-100 text-xs">
                  <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
                  </svg>
                  <span>100% Secure Payment</span>
                </div>
              </div>
            </div>
            <div className="flex space-x-2">
              <button
                onClick={() => setIsMinimized(!isMinimized)}
                className="text-white hover:text-emerald-200 transition-colors hidden md:block"
              >
                {isMinimized ? (
                  <svg className="w-4 h-4 md:w-5 md:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 15l7-7 7 7" />
                  </svg>
                ) : (
                  <svg className="w-4 h-4 md:w-5 md:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                  </svg>
                )}
              </button>
              <button
                onClick={() => {
                  setIsOpen(false);
                  setIsMinimized(false);
                  resetForm();
                }}
                className="text-white hover:text-emerald-200 transition-colors"
              >
                <svg className="w-4 h-4 md:w-5 md:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>

          {!isMinimized && (
            <div className="p-4 md:p-4 space-y-4 md:space-y-6 h-[calc(100%-80px)] md:h-[calc(100%-88px)] overflow-y-auto">
              {/* Enhanced Progress Steps */}
              <div className="mb-6">
                <div className="flex items-center justify-between mb-4">
                  {progressSteps.map((step, index) => (
                    <div key={step.step} className="flex flex-col items-center flex-1 relative">
                      {/* Step Circle with Gradient */}
                      <div className={`relative w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold transition-all duration-500 transform ${
                        currentStep >= index 
                          ? 'scale-110 shadow-lg' 
                          : 'scale-100'
                      } ${
                        currentStep >= index 
                          ? 'bg-gradient-to-br from-emerald-500 to-teal-500 text-white shadow-emerald-500/25' 
                          : 'bg-gray-400 text-white border border-white/20'
                      }`}>
                        {step.step}
                        {/* Active Step Glow */}
                        {currentStep === index && (
                          <div className="absolute inset-0 rounded-full bg-emerald-400 animate-ping opacity-20"></div>
                        )}
                      </div>
                      
                      {/* Connector Line */}
                      {index < progressSteps.length - 1 && (
                        <div className={`absolute top-5 left-1/2 w-full h-1 transform -translate-y-1/2 z-0 ${
                          currentStep > index 
                            ? 'bg-gradient-to-r from-emerald-500 to-teal-500' 
                            : 'bg-white/20'
                        }`}></div>
                      )}
                    </div>
                  ))}
                </div>
                
                {/* Step Titles */}
                <div className="flex justify-between">
                  {progressSteps.map((step, index) => (
                    <div key={step.step} className="flex flex-col items-center flex-1">
                      <h4 className={`font-bold text-xs transition-all duration-300 ${
                        currentStep >= index 
                          ? 'text-emerald-300' 
                          : 'text-white/40'
                      }`}>
                        {step.title}
                      </h4>
                      
                    </div>
                  ))}
                </div>
              </div>

              {/* Step 1: Select Donation */}
              {currentStep === 0 && (
                <div className="space-y-6">
                  {/* Donation Type Dropdown */}
                  <div>
                    <label className="block text-emerald-200 text-sm mb-2">
                      Type of Donation *
                    </label>
                    <div className="relative">
                      <select
                        value={donationType}
                        onChange={(e) => {
                          setDonationType(e.target.value);
                          if (errors.donationType) {
                            setErrors(prev => ({ ...prev, donationType: "" }));
                          }
                        }}
                        className={`w-full bg-white/10 border ${errors.donationType ? 'border-red-400' : 'border-white/20'} text-white px-4 py-3 text-sm rounded-xl focus:outline-none focus:border-emerald-400 focus:ring-4 focus:ring-emerald-500/20 backdrop-blur-sm appearance-none pr-10`}
                      >
                        {donationTypes.map((type) => (
                          <option key={type} value={type} className="bg-slate-800 text-white">
                            {type}
                          </option>
                        ))}
                      </select>
                      <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-emerald-300">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                        </svg>
                      </div>
                    </div>
                    {errors.donationType && (
                      <p className="text-red-300 text-xs mt-1 flex items-center gap-1">
                        <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                        </svg>
                        {errors.donationType}
                      </p>
                    )}
                  </div>

                  {/* Donation Amount - Same as Quick Donation */}
                  <div>
                    <label className="block text-emerald-200 text-sm font-medium mb-2">
                      Donation Amount *
                    </label>
                    <div className="grid grid-cols-3 gap-2 mb-3">
                      {presetAmounts.map((amount) => (
                        <button
                          key={amount}
                          onClick={() => handleDonation(amount)}
                          className={`group relative text-white px-2 py-2 rounded-full text-sm transition-all duration-300 transform hover:scale-105 border backdrop-blur-sm ${
                            donationAmount === amount
                              ? 'bg-emerald-500/30 border-emerald-400 scale-105' 
                              : 'bg-white/10 border-white/20 hover:border-emerald-400/50'
                          }`}
                        >
                          <span className="relative z-10">Rs. {amount}</span>
                          <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/20 to-teal-500/20 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                        </button>
                      ))}
                    </div>

                    {/* Custom Amount */}
                    <div className="space-y-2">
                      <label className="text-sm text-emerald-200">Or Enter Custom Amount *</label>
                      <div className="relative">
                        <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-emerald-300 text-sm z-10">
                          Rs.
                        </div>
                        <input
                          type="number"
                          value={customAmount}
                          onChange={handleCustomAmountChange}
                          onBlur={handleCustomAmountBlur}
                          onFocus={handleCustomAmountFocus}
                          placeholder="Enter Custom Amount"
                          className={`w-full bg-white/10 border ${errors.amount ? 'border-red-400' : 'border-white/20'} text-white placeholder-emerald-200/60 px-12 py-3 rounded-xl focus:outline-none focus:border-emerald-400 focus:ring-4 focus:ring-emerald-500/20 text-sm backdrop-blur-sm`}
                        />
                      </div>
                    </div>
                    {errors.amount && (
                      <p className="text-red-300 text-xs mt-1 flex items-center gap-1">
                        <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                        </svg>
                        {errors.amount}
                      </p>
                    )}
                  </div>

                  {/* Selected Summary - Only show when amount is valid */}
                  {donationAmount > 0 && (
                    <div className="bg-emerald-500/10 border border-emerald-400/30 rounded-xl p-4 backdrop-blur-sm">
                      <div className="text-center">
                        <div className="font-semibold text-emerald-300 text-sm">Selected Donation</div>
                        <div className="text-2xl font-bold text-emerald-400 mt-1">Rs. {donationAmount}</div>
                        <div className="text-emerald-300 text-sm mt-1">{donationType}</div>
                      </div>
                    </div>
                  )}

                  {/* Continue Button with Processing */}
                  <button 
                    onClick={handleNextStep}
                    disabled={isDonateButtonDisabled()}
                    className="w-full group relative bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 disabled:from-gray-600 disabled:to-gray-700 disabled:cursor-not-allowed text-white px-6 py-4 rounded-xl font-semibold text-lg transition-all duration-300 transform hover:scale-105 disabled:hover:scale-100 shadow-xl hover:shadow-emerald-500/30 overflow-hidden"
                  >
                    {isProcessing ? (
                      <div className="flex items-center justify-center gap-3">
                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                        Processing...
                      </div>
                    ) : (
                      <span className="relative z-10 flex items-center justify-center gap-3">
                        Continue
                        <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                        </svg>
                      </span>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
                  </button>
                </div>
              )}

              {/* Step 2: Personal Details */}
              {currentStep === 1 && (
                <div className="space-y-4">
                  <div className="text-center mb-4">
                    <h4 className="font-bold text-emerald-300 text-lg">Personal Information</h4>
                    <p className="text-emerald-200/80 text-sm">Help us serve you better</p>
                  </div>

                  {/* Name */}
                  <div>
                    <label className="block text-emerald-200 text-sm font-medium mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={donationDetails.name}
                      onChange={handleInputChange}
                      placeholder="Enter your full name"
                      className={`w-full bg-white/10 border ${errors.name ? 'border-red-400' : 'border-white/20'} text-white px-4 py-3 rounded-xl focus:outline-none focus:border-emerald-400 focus:ring-4 focus:ring-emerald-500/20 backdrop-blur-sm text-sm`}
                    />
                    {errors.name && (
                      <p className="text-red-300 text-xs mt-1 flex items-center gap-1">
                        <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                        </svg>
                        {errors.name}
                      </p>
                    )}
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-emerald-200 text-sm font-medium mb-2">
                      Email Address
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={donationDetails.email}
                      onChange={handleInputChange}
                      placeholder="your@email.com"
                      className="w-full bg-white/10 border border-white/20 text-white px-4 py-3 rounded-xl focus:outline-none focus:border-emerald-400 focus:ring-4 focus:ring-emerald-500/20 backdrop-blur-sm text-sm"
                    />
                  </div>

                  {/* Phone with Country Code */}
                  <div>
                    <label className="block text-emerald-200 text-sm font-medium mb-2">
                      Phone Number *
                    </label>
                    <div className="flex space-x-2">
                      <div className="relative w-32">
                        <select
                          value={donationDetails.countryCode}
                          onChange={handleCountryCodeChange}
                          className="w-full bg-white/10 border border-white/20 text-white px-3 py-3 rounded-xl focus:outline-none focus:border-emerald-400 focus:ring-4 focus:ring-emerald-500/20 backdrop-blur-sm text-sm appearance-none"
                        >
                          {countryCodes.map((country) => (
                            <option key={country.code} value={country.code} className="bg-slate-800 text-white">
                              {country.flag} {country.code}
                            </option>
                          ))}
                        </select>
                        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-emerald-300">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                          </svg>
                        </div>
                      </div>
                      <input
                        type="text"
                        name="phone"
                        value={donationDetails.phone}
                        onChange={handleInputChange}
                        placeholder="123456789"
                        className={`flex-1 bg-white/10 border ${errors.phone ? 'border-red-400' : 'border-white/20'} text-white px-4 py-3 rounded-xl focus:outline-none focus:border-emerald-400 focus:ring-4 focus:ring-emerald-500/20 backdrop-blur-sm text-sm`}
                      />
                    </div>
                    {errors.phone && (
                      <p className="text-red-300 text-xs mt-1 flex items-center gap-1">
                        <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                        </svg>
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    {/* Age */}
                    <div>
                      <label className="block text-emerald-200 text-sm font-medium mb-2">
                        Age *
                      </label>
                      <input
                        type="number"
                        name="age"
                        value={donationDetails.age}
                        onChange={handleInputChange}
                        placeholder="Age"
                        className={`w-full bg-white/10 border ${errors.age ? 'border-red-400' : 'border-white/20'} text-white px-4 py-3 rounded-xl focus:outline-none focus:border-emerald-400 focus:ring-4 focus:ring-emerald-500/20 backdrop-blur-sm text-sm`}
                      />
                      {errors.age && (
                        <p className="text-red-300 text-xs mt-1 flex items-center gap-1">
                          <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                          </svg>
                          {errors.age}
                        </p>
                      )}
                    </div>

                    {/* Gender */}
                    <div>
                      <label className="block text-emerald-200 text-sm font-medium mb-2">
                        Gender *
                      </label>
                      <select
                        name="gender"
                        value={donationDetails.gender}
                        onChange={handleInputChange}
                        className={`w-full bg-white/10 border ${errors.gender ? 'border-red-400' : 'border-white/20'} text-white px-4 py-3 rounded-xl focus:outline-none focus:border-emerald-400 focus:ring-4 focus:ring-emerald-500/20 backdrop-blur-sm text-sm`}
                      >
                        <option value="" className="bg-slate-800 text-white">Select Gender</option>
                        {genders.map(gender => (
                          <option key={gender} value={gender} className="bg-slate-800 text-white">{gender}</option>
                        ))}
                      </select>
                      {errors.gender && (
                        <p className="text-red-300 text-xs mt-1 flex items-center gap-1">
                          <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                          </svg>
                          {errors.gender}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {/* Step 3: Card Details */}
              {currentStep === 2 && (
                <div className="space-y-4">
                  <div className="text-center mb-4">
                    <h4 className="font-bold text-emerald-300 text-lg">Payment Details</h4>
                    <p className="text-emerald-200/80 text-sm">Secure card payment</p>
                  </div>

                  {/* Card Number */}
                  <div>
                    <label className="block text-emerald-200 text-sm font-medium mb-2">
                      Card Number *
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        name="cardNumber"
                        value={donationDetails.cardNumber}
                        onChange={handleInputChange}
                        placeholder="1234 5678 9012 3456"
                        className={`w-full bg-white/10 border ${errors.cardNumber ? 'border-red-400' : 'border-white/20'} text-white px-4 py-3 rounded-xl focus:outline-none focus:border-emerald-400 focus:ring-4 focus:ring-emerald-500/20 backdrop-blur-sm pr-12 text-sm`}
                      />
                      <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                        <CardLogo type={cardType} />
                      </div>
                    </div>
                    {errors.cardNumber && (
                      <p className="text-red-300 text-xs mt-1 flex items-center gap-1">
                        <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                        </svg>
                        {errors.cardNumber}
                      </p>
                    )}
                  </div>

                  {/* Cardholder Name */}
                  <div>
                    <label className="block text-emerald-200 text-sm font-medium mb-2">
                      Cardholder Name *
                    </label>
                    <input
                      type="text"
                      name="cardHolderName"
                      value={donationDetails.cardHolderName}
                      onChange={handleInputChange}
                      placeholder="John Doe"
                      className={`w-full bg-white/10 border ${errors.cardHolderName ? 'border-red-400' : 'border-white/20'} text-white px-4 py-3 rounded-xl focus:outline-none focus:border-emerald-400 focus:ring-4 focus:ring-emerald-500/20 backdrop-blur-sm text-sm`}
                    />
                    {errors.cardHolderName && (
                      <p className="text-red-300 text-xs mt-1 flex items-center gap-1">
                        <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                        </svg>
                        {errors.cardHolderName}
                      </p>
                    )}
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    {/* Expiry Date */}
                    <div>
                      <label className="block text-emerald-200 text-sm font-medium mb-2">
                        Expiry Date *
                      </label>
                      <input
                        type="text"
                        name="expiryDate"
                        value={donationDetails.expiryDate}
                        onChange={handleInputChange}
                        placeholder="MM/YY"
                        className={`w-full bg-white/10 border ${errors.expiryDate ? 'border-red-400' : 'border-white/20'} text-white px-4 py-3 rounded-xl focus:outline-none focus:border-emerald-400 focus:ring-4 focus:ring-emerald-500/20 backdrop-blur-sm text-sm`}
                      />
                      {errors.expiryDate && (
                        <p className="text-red-300 text-xs mt-1 flex items-center gap-1">
                          <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                          </svg>
                          {errors.expiryDate}
                        </p>
                      )}
                    </div>

                    {/* CVV */}
                    <div>
                      <label className="block text-emerald-200 text-sm font-medium mb-2">
                        CVV *
                      </label>
                      <input
                        type="text"
                        name="cvv"
                        value={donationDetails.cvv}
                        onChange={handleInputChange}
                        placeholder="123"
                        className={`w-full bg-white/10 border ${errors.cvv ? 'border-red-400' : 'border-white/20'} text-white px-4 py-3 rounded-xl focus:outline-none focus:border-emerald-400 focus:ring-4 focus:ring-emerald-500/20 backdrop-blur-sm text-sm`}
                      />
                      {errors.cvv && (
                        <p className="text-red-300 text-xs mt-1 flex items-center gap-1">
                          <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                          </svg>
                          {errors.cvv}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-2">
                    <div className="flex items-center space-x-2">
                      <CardLogo type="visa" />
                      <CardLogo type="mastercard" />
                    </div>
                    <div className="text-xs text-emerald-300/80">
                      Secure SSL encryption
                    </div>
                  </div>
                </div>
              )}

              {/* Step 4: Review & Confirm */}
              {currentStep === 3 && !showSuccess && (
                <div className="space-y-6">
                  <div className="text-center">
                    <h4 className="font-bold text-emerald-300 text-xl mb-2">Review Your Donation</h4>
                    <p className="text-emerald-200/80">Please confirm your donation details</p>
                  </div>

                  {/* Donation Summary */}
                  <div className="bg-white/10 border border-white/20 rounded-xl p-4 space-y-3 backdrop-blur-sm">
                    <div className="flex justify-between">
                      <span className="text-emerald-200">Donation Type:</span>
                      <span className="font-semibold text-white">{donationType}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-emerald-200">Amount:</span>
                      <span className="text-2xl font-bold text-emerald-400">Rs. {donationAmount}</span>
                    </div>
                    <div className="border-t border-white/20 pt-3 space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-emerald-200">Name:</span>
                        <span className="text-white">{donationDetails.name}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-emerald-200">Phone:</span>
                        <span className="text-white">{donationDetails.countryCode} {donationDetails.phone}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-emerald-200">Card:</span>
                        <span className="text-white">**** {donationDetails.cardNumber.slice(-4)}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-emerald-200">Cardholder:</span>
                        <span className="text-white">{donationDetails.cardHolderName}</span>
                      </div>
                    </div>
                  </div>

                  {/* Special Instructions */}
                  <div>
                    <label className="block text-emerald-200 text-sm font-medium mb-2">
                      Special Instructions (Optional)
                    </label>
                    <textarea
                      placeholder="Add dedication, special instructions, or prayer requests..."
                      className="w-full p-3 bg-white/10 border border-white/20 text-white rounded-xl focus:outline-none focus:border-emerald-400 focus:ring-4 focus:ring-emerald-500/20 resize-none transition-all duration-200 text-sm backdrop-blur-sm"
                      rows="3"
                    />
                  </div>

                  <button
                    onClick={handleCompleteDonation}
                    disabled={isProcessing}
                    className="w-full group relative bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 disabled:from-gray-600 disabled:to-gray-700 disabled:cursor-not-allowed text-white py-4 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 disabled:hover:scale-100 shadow-xl hover:shadow-emerald-500/30 overflow-hidden"
                  >
                    {isProcessing ? (
                      <div className="flex items-center justify-center gap-3">
                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                        Processing Donation...
                      </div>
                    ) : (
                      <span className="relative z-10 flex items-center justify-center gap-3">
                        Complete Donation
                        <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                        </svg>
                      </span>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
                  </button>
                </div>
              )}

              {/* Success Confirmation Page */}
              {showSuccess && (
                <div className="text-center space-y-6 animate-fade-in">
                  <div className="w-20 h-20 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full flex items-center justify-center mx-auto mb-4 animate-bounce-in">
                    <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  
                  <div>
                    <h3 className="text-2xl font-bold text-emerald-300 mb-2">Payment Successful!</h3>
                    <p className="text-emerald-200/80 mb-2">Thank you for your generous donation</p>
                    <p className="text-emerald-400 font-semibold mb-6">Rs. {donationAmount} • {donationType}</p>
                  </div>

                  {/* Donation Details Card */}
                  <div className="bg-white/10 border border-emerald-400/30 rounded-xl p-4 space-y-3 backdrop-blur-sm">
                    <div className="flex justify-between items-center">
                      <span className="text-emerald-200">Transaction ID:</span>
                      <span className="font-mono text-sm bg-white/10 text-white px-2 py-1 rounded border border-white/20">
                        {Date.now().toString().slice(-8)}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-emerald-200">Date:</span>
                      <span className="font-medium text-white">{new Date().toLocaleDateString()}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-emerald-200">Status:</span>
                      <span className="bg-emerald-500/20 text-emerald-300 px-2 py-1 rounded-full text-xs font-medium border border-emerald-400/30">
                        Completed
                      </span>
                    </div>
                  </div>
                  
                  <div className="space-y-3">
                    <button
                      onClick={resetForm}
                      className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white py-3 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105"
                    >
                      Make Another Donation
                    </button>
                    <button
                      onClick={() => setIsOpen(false)}
                      className="w-full border border-white/20 text-emerald-200 hover:bg-white/10 py-3 rounded-xl font-semibold transition-all duration-300"
                    >
                      Close
                    </button>
                  </div>
                  
                  <p className="text-sm text-emerald-200/60">
                    A receipt has been sent to your email
                  </p>
                </div>
              )}

              {/* Navigation Buttons */}
              {currentStep < 3 && !showSuccess && currentStep !== 0 && (
                <div className="flex space-x-3 pt-4">
                  {currentStep > 0 && (
                    <button
                      onClick={handlePrevStep}
                      className="flex-1 border-2 border-white/20 text-emerald-200 py-3 rounded-xl font-semibold hover:bg-white/10 transition-all duration-200"
                    >
                      Back
                    </button>
                  )}
                  <button
                    onClick={handleNextStep}
                    className="flex-1 bg-gradient-to-r from-emerald-600 to-teal-600 text-white py-3 rounded-xl font-semibold hover:from-emerald-500 hover:to-teal-500 transition-all duration-300 transform hover:scale-105"
                  >
                    {currentStep === 2 ? 'Review Donation' : 'Continue'}
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      <style jsx>{`
        @keyframes slide-up {
          from {
            transform: translateY(100%);
            opacity: 0;
          }
          to {
            transform: translateY(0);
            opacity: 1;
          }
        }

        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @keyframes bounce-in {
          0% { transform: scale(0.3); opacity: 0; }
          50% { transform: scale(1.05); opacity: 1; }
          70% { transform: scale(0.9); }
          100% { transform: scale(1); }
        }
        
        .animate-slide-up {
          animation: slide-up 0.3s ease-out;
        }

        .animate-fade-in {
          animation: fade-in 0.5s ease-out;
        }

        .animate-bounce-in {
          animation: bounce-in 0.6s ease-out;
        }
      `}</style>
    </>
  );
}