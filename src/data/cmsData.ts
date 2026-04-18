import { Brain, LineChart, Camera, Calculator, MessageCircle, Calendar } from 'lucide-react';

export const siteMetadata = {
  title: "BulkUp Pro",
  description: "Gain Healthy Weight with AI-Powered Plans. The definitive OS for your physical transformation.",
};

export const heroData = {
  headline: "Gain Healthy Weight with AI-Powered Plans",
  subheadline: "The definitive OS for your physical transformation. High-precision diet engineering meets professional workout tracking and real-time progress analytics",
  ctaText: "GET STARTED NOW"
};

export const kineticProtocol = [
  {
    step: "01",
    title: "Enter Parameters",
    description: "Input current biometrics, data, metabolism rate, and personal target rules for our AI engine."
  },
  {
    step: "02",
    title: "Get AI Synthesis",
    description: "Our neural networks generate a high-precision custom meal strategy and custom workout routine."
  },
  {
    step: "03",
    title: "Execute & Track",
    description: "Follow the daily protocol with seamless logging and watch your transformation in real-time."
  }
];

export const features = [
  {
    title: "AI Diet Planner",
    description: "Hyper-personalized meal frequencies and recipes engineered for a caloric surplus.",
    icon: "Brain",
    slug: "ai-diet-planner"
  },
  {
    title: "Workout Tracker",
    description: "Progressive overload tracking with 1M+ sets, reps, and high-intensity variants.",
    icon: "LineChart",
    slug: "workout-tracker"
  },
  {
    title: "Progress Photos",
    description: "Side-by-side visual analysis with body composition estimation technology.",
    icon: "Camera",
    slug: "progress-photos"
  },
  {
    title: "Macro Calculator",
    description: "Dynamic, undulated protocols adjusted exactly to your daily energy expenditure.",
    icon: "Calculator",
    slug: "macro-calculator"
  },
  {
    title: "Coach Chat",
    description: "24/7 AI-driven assistance for real-time questions and form advice.",
    icon: "MessageCircle",
    slug: "coach-chat"
  },
  {
    title: "Weekly Check-ins",
    description: "Automated performance reviews and protocol adjustments every 7 days.",
    icon: "Calendar",
    slug: "weekly-check-ins"
  }
];

export const testimonials = [
  {
    name: "Nathan M.",
    tag: "VERIFIED",
    result: "48kg -> 65kg",
    quote: '"The UI is so clean. I never knew I could hit 7k surplus goals without feeling sluggish. The AI macro adjustments are magic."'
  },
  {
    name: "Priya T.",
    tag: "VERIFIED",
    result: "45kg -> 52kg",
    quote: '"I struggled for years. BULKUP Pro gave me a structured plan that finally worked for my metabolism."'
  },
  {
    name: "Ralph S.",
    tag: "VERIFIED",
    result: "60kg -> 84kg",
    quote: '"Like managing a high-asset investing fund but for my body. Unbelievable results."'
  }
];

export const pricing = [
  {
    name: "BASE PROTOCOL",
    description: "Essential AI-driven bulk tracking toolkit",
    price: "$19",
    period: "/mo",
    features: [
      "AI Generated Diet Plan",
      "Macro Tracking",
      "Community Access"
    ],
    highlight: false,
    cta: "Select Base"
  },
  {
    name: "PERFORMANCE OS",
    description: "Full algorithmic tracking with coach integration",
    price: "$49",
    period: "/mo",
    features: [
      "Everything in Base",
      "AI Coach Access",
      "Nutritional Engineering",
      "Biometric Integration"
    ],
    highlight: true,
    cta: "Get Protocol",
    badge: "MOST POPULAR"
  }
];

export const faqs = [
  {
    question: "How to gain weight fast?",
    answer: "The key to gaining weight effectively is a consistent caloric surplus combined with progressive resistance training. Our AI plans calculate the exact surplus to prioritize lean muscle tissue."
  },
  {
    question: "Best diet for weight gain?",
    answer: "A diet rich in complex carbohydrates, high-quality proteins, and healthy fats. We create customized macros ensuring healthy surplus."
  },
  {
    question: "How many calories to bulk?",
    answer: "Typically a surplus of 300-500 calories above maintenance is recommended for steady, sustainable bulking. The app calculates your TDEE dynamically based on activity and metabolism."
  }
];
