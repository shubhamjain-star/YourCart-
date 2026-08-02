import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import content from "../data/content";

// Safe content fallback mapping
const signupContent = content?.signupContent || {
  hero: {
    brand: "BrandName",
    title: "Join us today\nand start exploring",
    description: "Create an account to gain access to exclusive features and manage your orders.",
    image: "",
    membersPrefix: "Joined by over",
    membersCount: "10k+",
    membersSuffix: "users worldwide",
    badgeTitle: "Secure & Reliable",
    badgeDescription: "Your data is protected with enterprise-grade encryption.",
    footer: "© 2026 BrandName. All rights reserved.",
  },
  form: {
    title: "Create an Account",
    subtitle: "Fill in the information below to get started",
    fullNameLabel: "Full Name",
    fullNamePlaceholder: "John Doe",
    usernameLabel: "Username",
    usernamePlaceholder: "johndoe",
    emailLabel: "Email Address",
    emailPlaceholder: "john@example.com",
    phoneNumberLabel: "Phone Number",
    phoneNumberPlaceholder: "+1 234 567 890",
    passwordLabel: "Password",
    passwordPlaceholder: "••••••••",
    confirmPasswordLabel: "Confirm Password",
    confirmPasswordPlaceholder: "••••••••",
    termsPrefix: "I agree to the",
    termsLinkText: "Terms of Service",
    termsAndText: "and",
    privacyLinkText: "Privacy Policy",
    signUpButton: "Create Account",
    divider: "Or sign up with",
    socials: { google: "Google", github: "GitHub" },
    alreadyHaveAccount: "Already have an account?",
    loginLink: "Sign In",
  },
};

const { hero, form } = signupContent;

export default function SignupPage() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    fullName: "",
    username: "",
    email: "",
    phoneNumber: "",
    password: "",
    confirmPassword: "",
    agreeToTerms: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const validateForm = () => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      toast.error("Please enter a valid email address.");
      return false;
    }

    if (formData.password.length < 6) {
      toast.error("Password must be at least 6 characters.");
      return false;
    }

    if (formData.password !== formData.confirmPassword) {
      toast.error("Passwords do not match!");
      return false;
    }

    if (!formData.agreeToTerms) {
      toast.error("You must accept the Terms and Privacy Policy.");
      return false;
    }

    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    try {
      setIsSubmitting(true);

      // Simulate network request/API latency
      await new Promise((resolve) => setTimeout(resolve, 800));

      const users = JSON.parse(localStorage.getItem("users")) || [];

      const userExists = users.some(
        (user) => user.email === formData.email || user.username === formData.username
      );

      if (userExists) {
        toast.error("An account with this email or username already exists.");
        setIsSubmitting(false);
        return;
      }

      // Store sanitized user details (omit or hash raw passwords in production)
      const newUser = {
        id: Date.now(),
        fullName: formData.fullName.trim(),
        username: formData.username.trim().toLowerCase(),
        email: formData.email.trim().toLowerCase(),
        phoneNumber: formData.phoneNumber.trim(),
        createdAt: new Date().toISOString(),
      };

      users.push(newUser);
      localStorage.setItem("users", JSON.stringify(users));

      toast.success("Account created successfully!");
      navigate("/login");
    } catch (err) {
      toast.error("An error occurred during signup. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const heroImageSrc =
    hero.image ||
    "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80";

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex items-center justify-center p-4 md:p-8 font-sans transition-colors duration-300">
      <div className="w-full max-w-6xl bg-white dark:bg-slate-900 rounded-3xl shadow-2xl dark:shadow-slate-950/50 overflow-hidden flex flex-col lg:flex-row min-h-[720px] border border-slate-100 dark:border-slate-800">
        
        {/* HERO PANEL */}
        <div className="relative hidden lg:flex lg:w-1/2 p-10 flex-col justify-between text-white bg-blue-600 dark:bg-slate-900 overflow-hidden">
          <img
            src={heroImageSrc}
            alt={hero.brand || "Hero Background"}
            className="absolute inset-0 w-full h-full object-cover opacity-40 dark:opacity-30 mix-blend-overlay"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-blue-900/90 via-blue-800/80 to-blue-950/95 dark:from-slate-950 dark:via-blue-950/70 dark:to-slate-900" />

          <div className="relative z-10">
            <span className="text-2xl font-black tracking-tight text-white/90">
              {hero.brand}
            </span>
          </div>

          <div className="relative z-10 my-auto py-8">
            <h1 className="text-4xl xl:text-5xl font-extrabold tracking-tight mb-4 leading-tight text-white whitespace-pre-line">
              {hero.title}
            </h1>
            <p className="text-blue-100 dark:text-slate-300 text-sm xl:text-base max-w-md leading-relaxed mb-8">
              {hero.description}
            </p>

            <div className="flex items-center gap-3 mb-10">
              <div className="flex -space-x-2">
                <div className="w-8 h-8 rounded-full border-2 border-blue-900 dark:border-slate-800 bg-blue-300 flex items-center justify-center text-xs font-bold text-blue-950">
                  JD
                </div>
                <div className="w-8 h-8 rounded-full border-2 border-blue-900 dark:border-slate-800 bg-blue-200 flex items-center justify-center text-xs font-bold text-blue-950">
                  SK
                </div>
                <div className="w-8 h-8 rounded-full border-2 border-blue-900 dark:border-slate-800 bg-blue-400 flex items-center justify-center text-xs font-bold text-blue-950">
                  AL
                </div>
              </div>
              <p className="text-xs font-semibold text-blue-100 dark:text-slate-300">
                {hero.membersPrefix} <span className="font-bold text-white">{hero.membersCount}</span> {hero.membersSuffix}
              </p>
            </div>

            <div className="bg-white/10 dark:bg-slate-800/40 backdrop-blur-md border border-white/15 dark:border-slate-700/50 rounded-2xl p-5 max-w-xs shadow-lg">
              <div className="w-9 h-9 rounded-xl bg-blue-500/30 flex items-center justify-center mb-3 text-blue-100 dark:text-blue-300 border border-white/10 dark:border-slate-700/50">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="font-bold text-sm text-white mb-1">
                {hero.badgeTitle}
              </h3>
              <p className="text-xs text-blue-100 dark:text-slate-300 leading-normal">
                {hero.badgeDescription}
              </p>
            </div>
          </div>

          <div className="relative z-10 text-xs text-blue-200 dark:text-slate-400">
            {hero.footer}
          </div>
        </div>

        {/* FORM PANEL */}
        <div className="w-full lg:w-1/2 p-8 sm:p-12 xl:p-14 flex flex-col justify-center bg-slate-100/50 dark:bg-slate-900">
          <div className="max-w-md mx-auto w-full">
            
            <div className="mb-6">
              <h2 className="text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
                {form.title}
              </h2>
              <p className="text-slate-500 dark:text-slate-400 text-xs sm:text-sm mt-1">
                {form.subtitle}
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    {form.fullNameLabel}
                  </label>
                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder={form.fullNamePlaceholder}
                    required
                    className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/50 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all placeholder:text-slate-400 dark:placeholder:text-slate-500 text-slate-800 dark:text-slate-100"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    {form.usernameLabel}
                  </label>
                  <input
                    type="text"
                    name="username"
                    value={formData.username}
                    onChange={handleChange}
                    placeholder={form.usernamePlaceholder}
                    required
                    className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/50 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all placeholder:text-slate-400 dark:placeholder:text-slate-500 text-slate-800 dark:text-slate-100"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  {form.emailLabel}
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder={form.emailPlaceholder}
                  required
                  className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/50 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all placeholder:text-slate-400 dark:placeholder:text-slate-500 text-slate-800 dark:text-slate-100"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  {form.phoneNumberLabel}
                </label>
                <input
                  type="tel"
                  name="phoneNumber"
                  value={formData.phoneNumber}
                  onChange={handleChange}
                  placeholder={form.phoneNumberPlaceholder}
                  className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/50 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all placeholder:text-slate-400 dark:placeholder:text-slate-500 text-slate-800 dark:text-slate-100"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    {form.passwordLabel}
                  </label>
                  <div className="relative">
                    <input
                      type={showPassword ? "text" : "password"}
                      name="password"
                      value={formData.password}
                      onChange={handleChange}
                      placeholder={form.passwordPlaceholder}
                      required
                      className="w-full pl-3.5 pr-9 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/50 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all placeholder:text-slate-400 dark:placeholder:text-slate-500 text-slate-800 dark:text-slate-100"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute inset-y-0 right-0 pr-2.5 flex items-center text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 focus:outline-none"
                    >
                      {showPassword ? (
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858-5.908a9.04 9.04 0 012.122-.063c4.478 0 8.268 2.943 9.542 7a10.025 10.025 0 01-4.132 5.411m-2.222-2.222a3 3 0 11-4.243-4.243" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3l18 18" />
                        </svg>
                      ) : (
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                        </svg>
                      )}
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    {form.confirmPasswordLabel}
                  </label>
                  <input
                    type="password"
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    placeholder={form.confirmPasswordPlaceholder}
                    required
                    className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/50 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all placeholder:text-slate-400 dark:placeholder:text-slate-500 text-slate-800 dark:text-slate-100"
                  />
                </div>
              </div>

              <div className="flex items-center pt-1">
                <input
                  id="agreeToTerms"
                  name="agreeToTerms"
                  type="checkbox"
                  checked={formData.agreeToTerms}
                  onChange={handleChange}
                  required
                  className="w-4 h-4 text-blue-600 border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 rounded focus:ring-blue-500 cursor-pointer"
                />
                <label htmlFor="agreeToTerms" className="ml-2 text-xs text-slate-600 dark:text-slate-400 cursor-pointer">
                  {form.termsPrefix}{" "}
                  <a href="#terms" className="text-blue-600 dark:text-blue-400 font-semibold hover:underline">
                    {form.termsLinkText}
                  </a>{" "}
                  {form.termsAndText}{" "}
                  <a href="#privacy" className="text-blue-600 dark:text-blue-400 font-semibold hover:underline">
                    {form.privacyLinkText}
                  </a>
                  .
                </label>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3 px-4 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 disabled:bg-blue-400 dark:disabled:bg-blue-900/50 text-white font-bold text-sm rounded-xl shadow-md transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:focus:ring-offset-slate-900 mt-2 flex items-center justify-center gap-2"
              >
                {isSubmitting ? (
                  <>
                    <svg className="animate-spin h-4 w-4 text-white" viewBox="0 0 24 24" fill="none">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    <span>Creating Account...</span>
                  </>
                ) : (
                  form.signUpButton
                )}
              </button>
            </form>

            <div className="relative my-5">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-slate-200 dark:border-slate-800" />
              </div>
              <div className="relative flex justify-center text-[10px] uppercase">
                <span className="bg-slate-100/50 dark:bg-slate-900 px-3 text-slate-400 dark:text-slate-500 font-bold tracking-wider">
                  {form.divider}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                className="flex items-center justify-center gap-2 py-2.5 px-4 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700/60 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800/80 transition-colors shadow-sm text-xs font-semibold text-slate-700 dark:text-slate-200"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
                </svg>
                {form.socials.google}
              </button>

              <button
                type="button"
                className="flex items-center justify-center gap-2 py-2.5 px-4 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700/60 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800/80 transition-colors shadow-sm text-xs font-semibold text-slate-700 dark:text-slate-200"
              >
                <svg className="w-4 h-4 fill-current text-slate-800 dark:text-slate-200" viewBox="0 0 24 24">
                  <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                </svg>
                {form.socials.github}
              </button>
            </div>

            <div className="mt-6 text-center text-xs text-slate-500 dark:text-slate-400">
              {form.alreadyHaveAccount}{" "}
              <Link
                to="/login"
                className="font-bold text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 transition-colors"
              >
                {form.loginLink}
              </Link>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}