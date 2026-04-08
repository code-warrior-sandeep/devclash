import { motion } from "framer-motion";
import { HiAcademicCap, HiStar, HiShieldCheck } from "react-icons/hi";

// ✅ FIXED IMAGE IMPORTS
import sandeepImg from "../assets/images/sandeep.jpg";
import ankitImg from "../assets/images/ankit.jpg";
import akashImg from "../assets/images/akash.jpg";
import ayanImg from "../assets/images/ayan.jpeg";
import sahilImg from "../assets/images/sahil.jpeg";
import avinashImg from "../assets/images/avinash.jpg";
import rajanImg from "../assets/images/rajan.jpeg";
import sandeepCHImg from "../assets/images/sandeepch.jpeg"; // 🔥 FIXED
import munishImg from "../assets/images/munish.jpeg";
import upendraImg from "../assets/images/upendranathtripathi.jpeg";

// 🔹 Avatar
function Avatar({ name, image }) {
  if (image) {
    return (
      <div className="w-full aspect-[4/3] overflow-hidden rounded-xl mb-4 bg-gray-100">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover object-top hover:scale-105 transition"
        />
      </div>
    );
  }

  const initials = name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  return (
    <div className="w-full aspect-[4/3] bg-blue-500 text-white flex items-center justify-center text-3xl font-bold rounded-xl mb-4">
      {initials}
    </div>
  );
}

// 🔹 Card
function PersonCard({ name, role, image }) {
  return (
    <motion.div
      whileHover={{ y: -5 }}
      className="bg-white p-4 rounded-2xl text-center shadow hover:shadow-lg transition"
    >
      <Avatar name={name} image={image} />
      <h4 className="font-semibold text-gray-900">{name}</h4>
      <p className="text-sm text-gray-500">{role}</p>
    </motion.div>
  );
}

// 🔹 Section Title
function SectionTitle({ icon: Icon, title }) {
  return (
    <div className="text-center mb-12">
      <Icon className="mx-auto text-blue-600 mb-2" size={30} />
      <h2 className="text-3xl font-bold text-gray-900">{title}</h2>
    </div>
  );
}

// 🔹 Data
const organizers = [
  { name: "Sandeep Singh", role: "Event Coordinator", image: sandeepImg },
  { name: "Ankit Kumar", role: "Event Coordinator", image: ankitImg },
  { name: "Akash Kumar", role: "Event Coordinator", image: akashImg },
  { name: "Ayan Sharma", role: "Event Coordinator", image: ayanImg },
  { name: "Sahil Prajapati", role: "Event Coordinator", image: sahilImg },
];

const supervisors = [
  { name: "Dr Avinash Singh", role: "Faculty Mentor", image: avinashImg },
  { name: "Dr Rajan Yadav", role: "Faculty Mentor", image: rajanImg },
  { name: "Dr Sandeep Chaudhary", role: "Faculty Mentor", image: sandeepCHImg },
  { name: "Dr Munish Saran", role: "Faculty Mentor", image: munishImg },
];

// 🔹 Main Component
export default function About() {
  return (
    <div className="min-h-screen bg-gray-50 pt-20 pb-16 px-4">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold mb-4">About DEVCLASH 🚀</h1>
          <p className="text-gray-600">
            A platform to innovate, compete and build real-world solutions.
          </p>
        </div>

        {/* HOD */}
        <section className="mb-24">
          <SectionTitle icon={HiAcademicCap} title="Head of Department" />

          <div className="bg-white rounded-3xl shadow-xl p-8 flex flex-col md:flex-row items-center gap-8">
            <img
              src={upendraImg}
              alt="HOD"
              className="w-64 h-72 object-cover rounded-xl"
            />

            <div>
              <h3 className="text-2xl font-bold">
                Dr Upendra Nath Tripathi
              </h3>
              <p className="text-blue-600 mb-3">
                HOD, Computer Science Department
              </p>
              <p className="text-gray-600">
                Inspiring innovation and guiding students toward excellence in
                technology and research.
              </p>
            </div>
          </div>
        </section>

        {/* Supervision */}
        <section className="mb-20">
          <SectionTitle icon={HiShieldCheck} title="Under Supervision" />

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {supervisors.map((p) => (
              <PersonCard key={p.name} {...p} />
            ))}
          </div>
        </section>

        {/* Organizers */}
        <section>
          <SectionTitle icon={HiStar} title="Organized By" />

          <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
            {organizers.map((p) => (
              <PersonCard key={p.name} {...p} />
            ))}
          </div>
        </section>

      </div>
    </div>
  );
}