"use client";
import Link from "next/link";
import { useState } from "react";
import { Eye, EyeOff, Mail, Lock, User, Phone, ChevronDown } from "lucide-react";

export default function SignUpPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    countryCode: "+94", // Default to Sri Lanka
    password: "",
    confirmPassword: ""
  });

  const countryCodes = [
    { code: "+94", country: "Sri Lanka", flag: "LK" },
    { code: "+91", country: "India", flag: "IN" },
    { code: "+1", country: "USA", flag: "US" },
    { code: "+44", country: "UK", flag: "GB" },
    { code: "+971", country: "UAE", flag: "AE" },
    { code: "+966", country: "Saudi Arabia", flag: "SA" },
    { code: "+60", country: "Malaysia", flag: "MY" },
    { code: "+65", country: "Singapore", flag: "SG" },
    { code: "+92", country: "Pakistan", flag: "PK" },
    { code: "+88", country: "Bangladesh", flag: "BD" },
  ];

  const validateField = (name, value) => {
    const newErrors = { ...errors };

    switch (name) {
      case 'firstName':
      case 'lastName':
        if (!value.trim()) {
          newErrors[name] = 'This field is required';
        } else if (!/^[A-Za-z\s]+$/.test(value)) {
          newErrors[name] = 'Name should contain only letters';
        } else {
          delete newErrors[name];
        }
        break;

      case 'email':
        if (!value.trim()) {
          newErrors.email = 'Email is required';
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
          newErrors.email = 'Please enter a valid email address';
        } else {
          delete newErrors.email;
        }
        break;

      case 'phone':
        const fullPhone = formData.countryCode + value;
        if (!value.trim()) {
          newErrors.phone = 'Phone number is required';
        } else if (!/^\d{9}$/.test(value)) {
          newErrors.phone = 'Phone number must be 9 digits';
        } else {
          delete newErrors.phone;
        }
        break;

      case 'password':
        if (!value) {
          newErrors.password = 'Password is required';
        } else if (value.length < 8) {
          newErrors.password = 'Password must be at least 8 characters';
        } else if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(value)) {
          newErrors.password = 'Password must contain uppercase, lowercase, and number';
        } else {
          delete newErrors.password;
        }
        break;

      case 'confirmPassword':
        if (!value) {
          newErrors.confirmPassword = 'Please confirm your password';
        } else if (value !== formData.password) {
          newErrors.confirmPassword = 'Passwords do not match';
        } else {
          delete newErrors.confirmPassword;
        }
        break;

      default:
        break;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    
    let processedValue = value;
    
    // Capitalize first letter of names
    if (name === 'firstName' || name === 'lastName') {
      processedValue = value.charAt(0).toUpperCase() + value.slice(1);
    }
    
    // Only allow numbers for phone
    if (name === 'phone') {
      processedValue = value.replace(/\D/g, '').slice(0, 9);
    }

    setFormData(prev => ({
      ...prev,
      [name]: processedValue
    }));

    // Validate field in real-time
    if (value.trim()) {
      validateField(name, processedValue);
    } else {
      // Clear error when field is empty
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleCountryCodeChange = (code) => {
    setFormData(prev => ({
      ...prev,
      countryCode: code
    }));
    setShowCountryDropdown(false);
    
    // Re-validate phone if there's a value
    if (formData.phone) {
      validateField('phone', formData.phone);
    }
  };

  const [showCountryDropdown, setShowCountryDropdown] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validate all fields
    const isFirstNameValid = validateField('firstName', formData.firstName);
    const isLastNameValid = validateField('lastName', formData.lastName);
    const isEmailValid = validateField('email', formData.email);
    const isPhoneValid = validateField('phone', formData.phone);
    const isPasswordValid = validateField('password', formData.password);
    const isConfirmPasswordValid = validateField('confirmPassword', formData.confirmPassword);

    if (isFirstNameValid && isLastNameValid && isEmailValid && isPhoneValid && isPasswordValid && isConfirmPasswordValid) {
      setIsLoading(true);
      // Handle sign up logic here
      console.log('Form data:', formData);
      setTimeout(() => setIsLoading(false), 1000);
    }
  };

  const handleSocialLogin = (provider) => {
    setIsLoading(true);
    console.log(`Signing up with ${provider}`);
    setTimeout(() => setIsLoading(false), 1000);
  };

  const selectedCountry = countryCodes.find(country => country.code === formData.countryCode);

  return (
    <div className="min-h-screen flex">
      {/* Left Side - Mosque Background */}
      <div className="hidden lg:flex lg:w-1/2 bg-cover bg-center bg-no-repeat" 
           style={{ backgroundImage: "url('/sign-bg.png')" }}>
        <div className="w-full bg-emerald-900/70 flex items-center justify-center p-12">
          <div className="text-white max-w-md">
            <h2 className="text-4xl font-bold mb-6">Join Our Spiritual Community</h2>
            <p className="text-lg text-emerald-100 mb-8">
              Create your account to access prayer times, community events, educational resources, 
              and connect with fellow believers in our growing mosque community.
            </p>
            
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-emerald-500/30 rounded-lg flex items-center justify-center">
                  <User className="w-5 h-5 text-emerald-300" />
                </div>
                <div>
                  <p className="text-2xl font-semibold">2,000+</p>
                  <p className="text-emerald-200 text-sm">Community Members</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-emerald-500/30 rounded-lg flex items-center justify-center">
                  <Phone className="w-5 h-5 text-emerald-300" />
                </div>
                <div>
                  <p className="text-2xl font-semibold">24/7</p>
                  <p className="text-emerald-200 text-sm">Community Support</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Side - Sign Up Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center px-4 sm:px-6 lg:px-8 py-8 bg-gradient-to-br from-emerald-100 to-green-100">
        <div className="w-full max-w-md">
          {/* Header */}
          <div className="text-center mb-5">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Create Account</h2>
            <p className="text-gray-600">Join our mosque community today</p>
          </div>

          {/* Social Sign Up Button */}
          <button
            onClick={() => handleSocialLogin("google")}
            disabled={isLoading}
            className="w-full flex items-center justify-center gap-3 bg-white border border-emerald-200 text-gray-700 font-medium py-2.5 px-4 rounded-full transition-all duration-200 hover:bg-emerald-50 hover:border-emerald-300 disabled:opacity-50 mb-6 shadow-sm"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
            </svg>
            Continue with Google
          </button>

          {/* Divider */}
          <div className="relative mb-3">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-emerald-200"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-gradient-to-br from-emerald-100 to-green-100 text-gray-500">Or sign up with email</span>
            </div>
          </div>

          {/* Sign Up Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Name Fields */}
            <div className="grid grid-cols-2 gap-4">
              {/* First Name */}
              <div>
                <div className="relative">
                  <User className="absolute left-5 top-1/2 transform -translate-y-1/2 text-emerald-400 w-4 h-4" />
                  <input
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    className={`w-full pl-12 text-gray-500 pr-4 py-3 border rounded-full focus:outline-none focus:ring-0 focus:border-emerald-500 transition-all duration-200 bg-white text-sm ${
                      errors.firstName ? 'border-red-300' : 'border-emerald-200'
                    }`}
                    placeholder="First name"
                    required
                  />
                </div>
                {errors.firstName && (
                  <p className="text-red-500 text-xs mt-1 ml-4">{errors.firstName}</p>
                )}
              </div>

              {/* Last Name */}
              <div>
                <div className="relative">
                  <User className="absolute left-5 top-1/2 transform -translate-y-1/2 text-emerald-400 w-4 h-4" />
                  <input
                    type="text"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    className={`w-full pl-12 text-gray-500 pr-4 py-3 border rounded-full focus:outline-none focus:ring-0 focus:border-emerald-500 transition-all duration-200 bg-white text-sm ${
                      errors.lastName ? 'border-red-300' : 'border-emerald-200'
                    }`}
                    placeholder="Last name"
                    required
                  />
                </div>
                {errors.lastName && (
                  <p className="text-red-500 text-xs mt-1 ml-4">{errors.lastName}</p>
                )}
              </div>
            </div>

            {/* Email */}
            <div>
              <div className="relative">
                <Mail className="absolute left-5 top-1/2 transform -translate-y-1/2 text-emerald-400 w-4 h-4" />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className={`w-full pl-12 text-sm text-gray-500 pr-4 py-3 border rounded-full focus:outline-none focus:ring-0 focus:border-emerald-500 transition-all duration-200 bg-white ${
                    errors.email ? 'border-red-300' : 'border-emerald-200'
                  }`}
                  placeholder="Enter your email"
                  required
                />
              </div>
              {errors.email && (
                <p className="text-red-500 text-xs mt-1 ml-4">{errors.email}</p>
              )}
            </div>

            {/* Phone with Country Code */}
            <div>
              <div className="flex gap-2">
                {/* Country Code Dropdown */}
                <div className="relative flex-shrink-0">
                  <button
                    type="button"
                    onClick={() => setShowCountryDropdown(!showCountryDropdown)}
                    className="flex items-center text-gray-500 gap-2 px-3 py-3 border border-emerald-200 rounded-full bg-white focus:outline-none focus:ring-0 focus:border-emerald-500 text-sm min-w-20"
                  >
                    <span>{selectedCountry.flag}</span>
                    <span>{selectedCountry.code}</span>
                    <ChevronDown size={14} />
                  </button>
                  
                  {showCountryDropdown && (
                    <div className="absolute top-full left-0 mt-1 w-48 bg-white border border-emerald-200 rounded-lg shadow-lg z-10 max-h-60 overflow-y-auto">
                      {countryCodes.map((country) => (
                        <button
                          key={country.code}
                          type="button"
                          onClick={() => handleCountryCodeChange(country.code)}
                          className="w-full px-3 py-2 text-left text-gray-500 hover:bg-emerald-50 flex items-center gap-3 text-sm"
                        >
                          {/* <span className="text-sm text-gray-600 ">{country.flag}</span> */}
                          <span className="flex-1 text-gray-500 text-sm">{country.country}</span>
                          <span className="text-gray-500 text-sm">{country.code}</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Phone Number Input */}
                <div className="relative flex-1">
                  <Phone className="absolute left-4 top-1/2 transform -translate-y-1/2 text-emerald-400 w-4 h-4" />
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className={`w-full pl-10 text-gray-500 text-sm pr-4 py-3 border rounded-full focus:outline-none focus:ring-0 focus:border-emerald-500 transition-all duration-200 bg-white ${
                      errors.phone ? 'border-red-300' : 'border-emerald-200'
                    }`}
                    placeholder="Phone number"
                    maxLength={9}
                    required
                  />
                </div>
              </div>
              {errors.phone && (
                <p className="text-red-500 text-xs mt-1 ml-4">{errors.phone}</p>
              )}
            </div>

            {/* Password */}
            <div>
              <div className="relative">
                <Lock className="absolute left-5 top-1/2 transform -translate-y-1/2 text-emerald-400 w-4 h-4" />
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  className={`w-full pl-12 text-gray-500 text-sm pr-12 py-3 border rounded-full focus:outline-none focus:ring-0 focus:border-emerald-500 transition-all duration-200 bg-white ${
                    errors.password ? 'border-red-300' : 'border-emerald-200'
                  }`}
                  placeholder="Create password (min 8 characters)"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-emerald-400 hover:text-emerald-600 transition-colors duration-200"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              {errors.password && (
                <p className="text-red-500 text-xs mt-1 ml-4">{errors.password}</p>
              )}
            </div>

            {/* Confirm Password */}
            <div>
              <div className="relative">
                <Lock className="absolute left-5 top-1/2 transform -translate-y-1/2 text-emerald-400 w-4 h-4" />
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  className={`w-full pl-12 text-gray-500 text-sm pr-12 py-3 border rounded-full focus:outline-none focus:ring-0 focus:border-emerald-500 transition-all duration-200 bg-white ${
                    errors.confirmPassword ? 'border-red-300' : 'border-emerald-200'
                  }`}
                  placeholder="Confirm password"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-emerald-400 hover:text-emerald-600 transition-colors duration-200"
                >
                  {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              {errors.confirmPassword && (
                <p className="text-red-500 text-xs mt-1 ml-4">{errors.confirmPassword}</p>
              )}
            </div>

            {/* Terms and Conditions */}
            <div className="flex items-center ml-4">
              <input 
                type="checkbox" 
                className="rounded border-emerald-300 text-emerald-600 focus:ring-emerald-500" 
                required
              />
              <span className="ml-2 text-gray-700 text-sm">
                I agree to the{" "}
                <Link href="/terms" className="text-emerald-600 hover:text-emerald-500 font-extralight">
                  Terms of Service
                </Link>{" "}
                and{" "}
                <Link href="/privacy" className="text-emerald-600 hover:text-emerald-500 font-extralight">
                  Privacy Policy
                </Link>
              </span>
            </div>

            {/* Sign Up Button */}
            <button 
              type="submit"
              className="w-full bg-gradient-to-r from-emerald-600 to-green-600 hover:from-emerald-700 hover:to-green-700 text-white font-semibold py-3.5 rounded-full transition-all duration-200 hover:scale-[1.02] active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-emerald-500/25"
              disabled={isLoading || Object.keys(errors).length > 0}
            >
              {isLoading ? (
                <div className="flex items-center justify-center">
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2"></div>
                  Creating account...
                </div>
              ) : (
                "Create Account"
              )}
            </button>
          </form>

          {/* Sign In Link */}
          <div className="text-center mt-6">
            <p className="text-gray-600">
              Already have an account?{" "}
              <Link 
                href="/signin" 
                className="text-emerald-600 hover:text-emerald-500 font-light transition-colors duration-200"
              >
                Sign in
              </Link>
            </p>
          </div>

          {/* Additional Info */}
          <div className="text-center mt-4 pt-6 border-t border-emerald-200">
            <p className="text-xs text-gray-500">
              Your information is secure and protected by our privacy policy
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}