import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ProblemSection from "@/components/ProblemSection";
import HowItWorks from "@/components/HowItWorks";
import WhatYouGet from "@/components/WhatYouGet";
import ArtifactGrid from "@/components/ArtifactGrid";
import SignupForm from "@/components/SignupForm";
import Footer from "@/components/Footer";

// Placeholder tweets - will be replaced with real X.com tweets
const tweets = [
  {
    id: "1",
    author: "Developer",
    handle: "@dev",
    avatar: "D",
    content: "AI generated my UI components but they all look like they're from different apps. The spacing is off, colors don't match, nothing feels cohesive.",
    date: "Dec 2024",
  },
  {
    id: "2",
    author: "Designer",
    handle: "@designer",
    avatar: "D",
    content: "Spent 3 hours fixing AI-generated buttons because each one had different border radius, padding, and hover states. So much for 'saving time'.",
    date: "Dec 2024",
  },
  {
    id: "3",
    author: "Indie Hacker",
    handle: "@indie",
    avatar: "I",
    content: "The problem with AI coding assistants isn't the code quality - it's that they have no concept of design systems. Every component is an island.",
    date: "Dec 2024",
  },
  {
    id: "4",
    author: "Frontend Dev",
    handle: "@frontend",
    avatar: "F",
    content: "Asked Cursor to add a card component. It used completely different styles than my existing cards. Now I have 4 different card variants that don't match.",
    date: "Dec 2024",
  },
  {
    id: "5",
    author: "Founder",
    handle: "@founder",
    avatar: "F",
    content: "I'm not a designer but I know when something looks wrong. AI keeps generating components that technically work but look amateur together.",
    date: "Dec 2024",
  },
  {
    id: "6",
    author: "Vibecoder",
    handle: "@vibecoder",
    avatar: "V",
    content: "The dream: describe my app and get a cohesive design system. The reality: each prompt gives me Frankenstein components that need manual fixing.",
    date: "Dec 2024",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <ProblemSection tweets={tweets} />
      <HowItWorks />
      <WhatYouGet />
      <ArtifactGrid />
      <SignupForm />
      <Footer />
    </main>
  );
}
