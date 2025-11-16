"use client";

import { useState } from "react";
import Image from "next/image";

export default function QuickDonation() {
  const [customAmount, setCustomAmount] = useState("");
  const [donationType, setDonationType] = useState("General Donation");
  const [isProcessing, setIsProcessing] = useState(false);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [errors, setErrors] = useState({});
  const [cardType, setCardType] = useState("");
  
  const [cardDetails, setCardDetails] = useState({
    cardNumber: "",
    expiryDate: "",
    cvv: "",
    name: ""
  });

  const donationAmounts = [50, 100, 500, 1000, 2500, 5000];
  const donationTypes = [
    "General Donation",
    "Baitul Zakat",
    "Baitul Mal Fund", 
    "Sadaqah Contribution",
    "Mosque maintenance",
    "Monthly contribution"
  ];

  // Detect card type based on card number (Visa and MasterCard only)
  const detectCardType = (number) => {
    const cleaned = number.replace(/\s/g, '');
    
    if (/^4/.test(cleaned)) {
      return "visa";
    } else if (/^5[1-5]/.test(cleaned)) {
      return "mastercard";
    } else {
      return "";
    }
  };

  const handleDonation = (amount) => {
    setCustomAmount(amount.toString());
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!customAmount || parseFloat(customAmount) <= 0) {
      newErrors.amount = "Please enter a valid donation amount";
    }
    
    if (!donationType) {
      newErrors.donationType = "Please select a donation type";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validatePaymentForm = () => {
    const newErrors = {};
    
    if (!cardDetails.cardNumber.trim()) {
      newErrors.cardNumber = "Card number is required";
    } else if (cardDetails.cardNumber.replace(/\s/g, '').length !== 16) {
      newErrors.cardNumber = "Card number must be 16 digits";
    } else if (!cardType) {
      newErrors.cardNumber = "Only Visa and MasterCard are accepted";
    }
    
    if (!cardDetails.expiryDate.trim()) {
      newErrors.expiryDate = "Expiry date is required";
    } else {
      const [month, year] = cardDetails.expiryDate.split('/');
      if (!month || !year || month.length !== 2 || year.length !== 2) {
        newErrors.expiryDate = "Please use MM/YY format";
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
    
    if (!cardDetails.cvv.trim()) {
      newErrors.cvv = "CVV is required";
    } else if (cardDetails.cvv.length !== 3) {
      newErrors.cvv = "CVV must be 3 digits";
    }
    
    if (!cardDetails.name.trim()) {
      newErrors.name = "Cardholder name is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleCustomDonation = () => {
    if (validateForm()) {
      setIsProcessing(true);
      setTimeout(() => {
        setIsProcessing(false);
        setShowPaymentModal(true);
        setErrors({});
      }, 2000);
    }
  };

  const handlePayment = (e) => {
    e.preventDefault();
    if (validatePaymentForm()) {
      setIsProcessing(true);
      setTimeout(() => {
        setIsProcessing(false);
        setShowPaymentModal(false);
        setShowSuccessModal(true);
        setErrors({});
      }, 3000);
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
      if (formattedValue.length <= 19) { // 16 digits + 3 spaces
        setCardDetails(prev => ({ ...prev, [name]: formattedValue }));
        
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
        setCardDetails(prev => ({ ...prev, [name]: formattedValue }));
      }
      return;
    }
    
    // Limit CVV to 3 digits
    if (name === "cvv") {
      if (value.length <= 3) {
        setCardDetails(prev => ({ ...prev, [name]: value.replace(/\D/g, '') }));
      }
      return;
    }
    
    setCardDetails(prev => ({ ...prev, [name]: value }));
  };

  const resetDonation = () => {
    setCustomAmount("");
    setDonationType("General Donation");
    setCardDetails({
      cardNumber: "",
      expiryDate: "",
      cvv: "",
      name: ""
    });
    setCardType("");
    setErrors({});
    setShowSuccessModal(false);
  };

  // Card type logos with PNG images
  const CardLogo = ({ type }) => {
    if (type === "visa") {
      return (
        <div className="w-8 h-5 flex items-center justify-center">
          <Image
            src="/Vcard.png"
            alt="Visa"
            width={32}
            height={20}
            className="object-contain"
          />
        </div>
      );
    } else if (type === "mastercard") {
      return (
        <div className="w-8 h-5 flex items-center justify-center">
          <Image
            src="/Mcard.png"
            alt="MasterCard"
            width={32}
            height={20}
            className="object-contain"
          />
        </div>
      );
    }
    return null;
  };

  return (
    <>
      <div className="relative">
        <div className="text-white space-y-6 lg:space-y-8 p-6 lg:p-8 rounded-3xl bg-white/5 backdrop-blur-sm border border-white/20 shadow-2xl from-slate-900/90 to-purple-900/80 transform hover:scale-[1.02] transition-transform duration-500">
          <div className="text-center mb-6">
            <h2 className="text-xl md:text-2xl font-bold text-white mb-3">
              Quick Donation
            </h2>
            <p className="text-emerald-300 font-semibold text-sm">
              Support Our Mission
            </p>
            <div className="w-16 h-1 bg-gradient-to-r from-emerald-400 to-teal-500 rounded-full mx-auto mt-2"></div>
          </div>

          {/* Donation Type Dropdown */}
          <div className="mb-6">
            <label className="block text-emerald-200 text-sm font-medium mb-2">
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
                className={`w-full bg-white/10 border ${errors.donationType ? 'border-red-400' : 'border-white/20'} text-white px-4 py-3 rounded-xl focus:outline-none focus:border-emerald-400 focus:ring-4 focus:ring-emerald-500/20 backdrop-blur-sm appearance-none pr-10`}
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

          {/* Donation Amount Options */}
          <div className="mb-6">
            <label className="block text-emerald-200 text-sm font-medium mb-2">
              Donation Amount *
            </label>
            <div className="grid grid-cols-3 gap-3">
              {donationAmounts.map((amount) => (
                <button
                  key={amount}
                  type="button"
                  onClick={() => handleDonation(amount)}
                  className={`group relative text-white px-2 py-2 rounded-full font-semibold text-base transition-all duration-300 transform hover:scale-105 border backdrop-blur-sm ${
                    customAmount === amount.toString() 
                      ? 'bg-emerald-500/30 border-emerald-400 scale-105' 
                      : 'bg-white/10 border-white/20 hover:border-emerald-400/50'
                  }`}
                >
                  <span className="relative z-10">Rs. {amount}</span>
                  <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/20 to-teal-500/20 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </button>
              ))}
            </div>
          </div>

          {/* Custom Amount Input */}
          <div className="mb-6 relative">
            <label className="block text-emerald-200 text-sm font-medium mb-2">
              Or Enter Custom Amount *
            </label>
            <div className="relative">
              <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-emerald-300 font-semibold z-10">
                Rs.
              </div>
              <input
                type="number"
                value={customAmount}
                onChange={(e) => {
                  setCustomAmount(e.target.value);
                  if (errors.amount) {
                    setErrors(prev => ({ ...prev, amount: "" }));
                  }
                }}
                placeholder="Enter Custom Amount"
                className={`w-full bg-white/10 border ${errors.amount ? 'border-red-400' : 'border-white/20'} text-white placeholder-emerald-200/60 px-14 py-4 rounded-xl focus:outline-none focus:border-emerald-400 focus:ring-4 focus:ring-emerald-500/20 text-md backdrop-blur-sm`}
              />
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

          {/* Donate Button */}
          <button 
            onClick={handleCustomDonation}
            disabled={!customAmount || isProcessing}
            className="w-full group relative bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 disabled:from-gray-600 disabled:to-gray-700 disabled:cursor-not-allowed text-white px-6 py-4 rounded-xl font-semibold text-lg transition-all duration-300 transform hover:scale-105 disabled:hover:scale-100 shadow-xl hover:shadow-emerald-500/30 overflow-hidden mb-4"
          >
            {isProcessing ? (
              <div className="flex items-center justify-center gap-3">
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                Processing...
              </div>
            ) : (
              <span className="relative z-10 flex items-center justify-center gap-3">
                Donate Now
                <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </span>
            )}
            <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
          </button>

          {/* Secure Payment Note */}
          <div className="text-center">
            <div className="flex items-center justify-center gap-2 text-emerald-200/80 text-xs md:text-sm">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
              </svg>
              <span>100% Secure Payment • Zakat & Sadaqah Accepted</span>
            </div>
          </div>
        </div>
        
        {/* Decorative elements */}
        <div className="absolute -top-4 -right-4 w-8 h-8 bg-emerald-400 rounded-full blur-sm opacity-70"></div>
        <div className="absolute -bottom-4 -left-4 w-6 h-6 bg-purple-400 rounded-full blur-sm opacity-70"></div>
      </div>

      {/* Payment Modal */}
      {showPaymentModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fade-in overflow-y-auto">
          <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full transform scale-95 animate-scale-in my-8">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-bold text-gray-900">Make Your Donation</h3>
                <button 
                  onClick={() => setShowPaymentModal(false)}
                  className="text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
              <p className="text-gray-600 mt-2">Donating Rs. {customAmount} to {donationType}</p>
              <div className="flex items-center gap-2 mt-2 text-sm text-green-500">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
                Accepting Visa and MasterCard only
              </div>
            </div>

            <form onSubmit={handlePayment} className="p-6 space-y-4">
              {/* Card Number */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Card Number *
                </label>
                <div className="relative">
                  <input
                    type="text"
                    name="cardNumber"
                    value={cardDetails.cardNumber}
                    onChange={handleInputChange}
                    placeholder="1234 5678 9012 3456"
                    className={`w-full border ${errors.cardNumber ? 'border-red-500' : 'border-gray-300'} rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all duration-200 pr-12`}
                    required
                  />
                  <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                    <CardLogo type={cardType} />
                  </div>
                </div>
                {errors.cardNumber && (
                  <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
                    <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                    </svg>
                    {errors.cardNumber}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-2 gap-4">
                {/* Expiry Date */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Expiry Date *
                  </label>
                  <input
                    type="text"
                    name="expiryDate"
                    value={cardDetails.expiryDate}
                    onChange={handleInputChange}
                    placeholder="MM/YY"
                    className={`w-full border ${errors.expiryDate ? 'border-red-500' : 'border-gray-300'} rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all duration-200`}
                    required
                  />
                  {errors.expiryDate && (
                    <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
                      <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                      </svg>
                      {errors.expiryDate}
                    </p>
                  )}
                </div>

                {/* CVV */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    CVV *
                  </label>
                  <input
                    type="text"
                    name="cvv"
                    value={cardDetails.cvv}
                    onChange={handleInputChange}
                    placeholder="123"
                    className={`w-full border ${errors.cvv ? 'border-red-500' : 'border-gray-300'} rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all duration-200`}
                    required
                  />
                  {errors.cvv && (
                    <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
                      <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                      </svg>
                      {errors.cvv}
                    </p>
                  )}
                </div>
              </div>

              {/* Cardholder Name */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Cardholder Name *
                </label>
                <input
                  type="text"
                  name="name"
                  value={cardDetails.name}
                  onChange={handleInputChange}
                  placeholder="John Doe"
                  className={`w-full border ${errors.name ? 'border-red-500' : 'border-gray-300'} rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all duration-200`}
                  required
                />
                {errors.name && (
                  <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
                    <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                    </svg>
                    {errors.name}
                  </p>
                )}
              </div>

              <div className="flex items-center justify-between pt-4">
                <div className="flex items-center space-x-2">
                  <div className="w-8 h-5 flex items-center justify-center">
                    <Image
                      src="/Vcard.png"
                      alt="Visa"
                      width={32}
                      height={20}
                      className="object-contain"
                    />
                  </div>
                  <div className="w-8 h-5 flex items-center justify-center">
                    <Image
                      src="/Mcard.png"
                      alt="MasterCard"
                      width={32}
                      height={20}
                      className="object-contain"
                    />
                  </div>
                </div>
                
                <button
                  type="submit"
                  disabled={isProcessing}
                  className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white px-8 py-3 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                >
                  {isProcessing ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                      Processing...
                    </>
                  ) : (
                    <>
                      Pay Now
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                      </svg>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Success Modal */}
      {showSuccessModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fade-in">
          <div className="bg-white rounded-3xl shadow-2xl max-w-sm w-full transform scale-95 animate-scale-in text-center p-8">
            <div className="w-20 h-20 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full flex items-center justify-center mx-auto mb-6 animate-bounce-in">
              <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
              </svg>
            </div>
            
            <h3 className="text-2xl font-bold text-gray-900 mb-2">Payment Successful!</h3>
            <p className="text-gray-600 mb-2">Thank you for your generous donation</p>
            <p className="text-emerald-600 font-semibold mb-6">Rs. {customAmount} • {donationType}</p>
            
            <div className="space-y-3">
              <button
                onClick={resetDonation}
                className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white py-3 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105"
              >
                Make Another Donation
              </button>
              <button
                onClick={() => setShowSuccessModal(false)}
                className="w-full border border-gray-300 text-gray-700 hover:bg-gray-50 py-3 rounded-xl font-semibold transition-all duration-300"
              >
                Close
              </button>
            </div>
            
            <p className="text-sm text-gray-500 mt-6">
              A receipt has been sent to your email
            </p>
          </div>
        </div>
      )}

      <style jsx>{`
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes scale-in {
          from { transform: scale(0.9); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }
        @keyframes bounce-in {
          0% { transform: scale(0.3); opacity: 0; }
          50% { transform: scale(1.05); opacity: 1; }
          70% { transform: scale(0.9); }
          100% { transform: scale(1); }
        }
        .animate-fade-in { animation: fade-in 0.3s ease-out; }
        .animate-scale-in { animation: scale-in 0.3s ease-out; }
        .animate-bounce-in { animation: bounce-in 0.6s ease-out; }
        
        /* Custom scrollbar for dropdown */
        select {
          scrollbar-width: thin;
          scrollbar-color: rgba(74, 222, 128, 0.5) transparent;
        }
        
        select::-webkit-scrollbar {
          width: 6px;
        }
        
        select::-webkit-scrollbar-track {
          background: transparent;
        }
        
        select::-webkit-scrollbar-thumb {
          background-color: rgba(74, 222, 128, 0.5);
          border-radius: 3px;
        }
        
        select::-webkit-scrollbar-thumb:hover {
          background-color: rgba(74, 222, 128, 0.7);
        }
      `}</style>
    </>
  );
}