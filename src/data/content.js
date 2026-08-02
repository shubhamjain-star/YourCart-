import manimg from "../assets/images/manimg.png";
const content = {

  homeContent:{

    hero: {
    badge: "Explore latest collections",
    titleLine1: "Artisanal Craft",
    titleLine2: "Redefined.",
    description:
      "Discover an exclusive range of high-performance electronics, sustainable fashion, and architectural home pieces curated for the modern connoisseur.",
    primaryBtn: "Shop The Collection",
    },

    categories: {
    heading: "Shop by Category",
    subheading: "Precision selected essentials for your lifestyle.",
    exploreAll: "Explore All",
    items: {
      audio: {
        tag: "Electronics",
        title: "Audio",
      },
      fashion: {
        tag: "Apparel",
        title: "Fashion",
      },
      decor: {
        tag: "Interior",
        title: "Home Decor",
      },
      newArrivals: {
        badgeLetter: "Y",
        title: "New Arrivals",
        subtitle: "Updated weekly",
      },
    },
  },

  flashSale: {
    badge: "Flash Sale",
    title: "Elevate Your Living Space - 40% OFF",
    buttonText: "Claim Offer",
  },

  },

  loginContent:{

    hero: {
      badge: "Premium Shopping",
      title: "Shop smarter,\nshop better.",
      description:
        "Discover thousands of premium products, exclusive deals, and a seamless shopping experience all in one place.",
      membersText: "Trusted by",
      membersCount: "10k+",
      membersSuffix: "happy customers",
      footer: "© 2026 YourCart. All rights reserved.",

      // Leave empty for now
      image: manimg,
    },

    form: {
      brand: "YourCart",
      subtitle: "Welcome back! Please sign in to continue.",

      emailLabel: "Email Address",
      emailPlaceholder: "name@example.com",

      passwordLabel: "Password",
      passwordPlaceholder: "••••••••",

      forgotPassword: "Forgot password?",
      remember: "Remember for 30 days",

      signInButton: "Sign In",

      divider: "OR CONTINUE WITH",

      noAccount: "Don't have an account?",
      createAccount: "Create an account",
    },
  },

    signupContent: {
    hero: {
      brand: "YourCart",
      title: "Elevate Your\nShopping Journey",
      description:
        "Join a community of discerning collectors and design enthusiasts. Experience luxury commerce redefined through precision and speed.",
      membersPrefix: "Join",
      membersCount: "10k+",
      membersSuffix: "curated members",
      badgeTitle: "Secure & Private",
      badgeDescription:
        "Your data is encrypted with enterprise-grade security protocols.",
      footer: "© 2026 YourCart. All rights reserved.",
      image: "",
    },

    form: {
      title: "Create Account",
      subtitle: "Please enter your details to start your journey.",

      fullNameLabel: "Full Name",
      fullNamePlaceholder: "Jane Doe",

      usernameLabel: "Username",
      usernamePlaceholder: "janedoe",

      emailLabel: "Email Address",
      emailPlaceholder: "jane@gmail.com",

      phoneNumberLabel: "Phone Number",
      phoneNumberPlaceholder: "+91 XXXXX XXXXX ",

      passwordLabel: "Password",
      passwordPlaceholder: "••••••••",

      confirmPasswordLabel: "Confirm Password",
      confirmPasswordPlaceholder: "••••••••",

      termsPrefix: "I agree to the",
      termsLinkText: "Terms of Service",
      termsAndText: "and",
      privacyLinkText: "Privacy Policy",

      signUpButton: "Create Account",

      divider: "OR SIGN UP WITH",

      socials: {
        google: "Google",
        github: "GitHub",
      },

      alreadyHaveAccount: "Already have an account?",
      loginLink: "Log in",
    },
  },

  footerContent: {
    brand: {
      title: "YourCart",
      description:
        "Redefining Ecommerce through artisanal curation and technological innovation. Providing the world's finest collections since 2012.",
    },

    sections: [
      {
        title: "Collections",
        links: [
          "New Arrivals",
          "Best Sellers",
          "Limited Editions",
          "Sustainable Choice",
          "The Journal",
        ],
      },
      {
        title: "Support",
        links: [
          "Contact Us",
          "Shipping & Returns",
          "FAQ",
          "Size Guide",
          "Store Locator",
        ],
      },
      {
        title: "Company",
        links: [
          "About Us",
          "Careers",
          "Sustainability Report",
          "Privacy Policy",
          "Terms of Service",
        ],
      },
    ],

    bottomLinks: ["Privacy", "Terms", "Cookies"],
  },
};

export default content;