import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { HiCurrencyRupee, HiUserGroup, HiCode } from "react-icons/hi";

// 🔹 LOOP TYPING EFFECT
function TypingText({ text, speed = 100, delay = 1500 }) {
  const [displayedText, setDisplayedText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let timeout;

    if (!isDeleting && displayedText.length < text.length) {
      timeout = setTimeout(() => {
        setDisplayedText(text.slice(0, displayedText.length + 1));
      }, speed);
    } 
    else if (isDeleting && displayedText.length > 0) {
      timeout = setTimeout(() => {
        setDisplayedText(text.slice(0, displayedText.length - 1));
      }, speed / 2);
    } 
    else if (!isDeleting && displayedText.length === text.length) {
      timeout = setTimeout(() => setIsDeleting(true), delay);
    } 
    else if (isDeleting && displayedText.length === 0) {
      timeout = setTimeout(() => setIsDeleting(false), 500);
    }

    return () => clearTimeout(timeout);
  }, [displayedText, isDeleting, text, speed, delay]);

  return (
    <span>
      {displayedText}
      <span className="ml-1 animate-pulse">|</span>
    </span>
  );
}

const eventDetails = [
  {
    title: "Registration Opens",
    value: "08 April 2026",
    sub: "11 April 2026",
  },
  {
    title: "Presentation Day",
    value: "14 April 2026",
    sub: "Final Showcase",
  },
  {
    title: "Prize Pool",
    value: "₹1,000",
    sub: "Cash Prize",
  },
  {
    title: "Team Size",
    value: "Up to 2",
    sub: "Students per team",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50 pt-20 px-4">

      {/* 🔥 HERO */}
      <section className="text-center max-w-3xl mx-auto mb-20">

        <h1 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight 
        bg-gradient-to-r from-blue-600 to-indigo-600 text-transparent bg-clip-text">
          <TypingText text="DEVCLASH 2026" />
        </h1>

        {/* 🔥 UPDATED DESCRIPTION */}
        <p className="text-gray-600 text-base md:text-lg leading-relaxed space-y-2">
          DEVCLASH 2026 is more than just a competition — it's a platform where 
          innovation meets creativity and ideas turn into real-world solutions.
        </p>

        <Link to="/register">
          <button className="mt-8 bg-blue-600 text-white px-6 py-3 rounded-md text-sm font-medium hover:bg-blue-700 transition shadow-sm hover:shadow-md">
            Register Now
          </button>
        </Link>
      </section>

      {/* 🔥 EVENT DETAILS */}
      <section className="max-w-5xl mx-auto mb-20">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {eventDetails.map((item, i) => (
            <div
              key={i}
              className="bg-white rounded-xl p-5 shadow-sm hover:shadow-lg transition duration-300"
            >
              <p className="text-xs text-gray-500 mb-2">{item.title}</p>
              <p className="text-lg font-semibold text-gray-900">{item.value}</p>
              <p className="text-xs text-gray-500 mt-1">{item.sub}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 🔥 FEATURES */}
      <section className="max-w-6xl mx-auto mb-10">
        <h2 className="text-2xl md:text-3xl font-semibold text-center mb-12 text-gray-900">
          Why Participate?
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          <div className="bg-white rounded-xl p-6 shadow-sm hover:shadow-lg transition duration-300 text-center">
            <HiCode className="mx-auto text-blue-600 mb-4" size={32} />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Build & Innovate
            </h3>
            <p className="text-sm text-gray-600">
              Work on real-world ideas and improve your coding skills.
            </p>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm hover:shadow-lg transition duration-300 text-center">
            <HiUserGroup className="mx-auto text-blue-600 mb-4" size={32} />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Team Collaboration
            </h3>
            <p className="text-sm text-gray-600">
              Work with your team and build something impactful together.
            </p>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm hover:shadow-lg transition duration-300 text-center">
            <HiCurrencyRupee className="mx-auto text-blue-600 mb-4" size={32} />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Win Rewards
            </h3>
            <p className="text-sm text-gray-600">
              Compete and win exciting prizes and recognition.
            </p>
          </div>

        </div>
      </section>

    </div>
  );
}