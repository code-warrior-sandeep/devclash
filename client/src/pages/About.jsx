import { motion } from "framer-motion";
import { HiAcademicCap, HiStar, HiShieldCheck } from "react-icons/hi";

// 🔹 IMPORT IMAGES
import sandeepImg from "../assets/images/sandeep.jpg";
import ankitImg from "../assets/images/ankit.jpg";
import akashImg from "../assets/images/akash.jpg";
import ayanImg from "../assets/images/ayan.jpeg";
import sahilImg from "../assets/images/sahil.jpeg";
import avinashImg from "../assets/images/avinash.jpg";
import rajanImg from "../assets/images/rajan.jpeg";
import sandeepCHImg from "../assets/images/sandeepCH.jpeg";
import munishImg from "../assets/images/munish.jpeg";
import upendraImg from "../assets/images/upendranathtripathi.jpeg";

// 🔹 Avatar (PERFECT IMAGE FIT)
function Avatar({ name, image }) {
  if (image) {
    return (
      <div className="w-full aspect-[4/3] overflow-hidden rounded-xl mb-4 bg-gray-100">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover object-top transition duration-300 hover:scale-105"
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
    <div className="w-full aspect-[4/3] rounded-xl bg-blue-500 text-white flex items-center justify-center text-3xl font-bold mb-4">
      {initials}
    </div>
  );
}

// 🔹 CARD (PREMIUM NO BORDER)
function PersonCard({ name, role, image }) {
  return (
    <motion.div
      whileHover={{ y: -6 }}
      className="bg-white rounded-2xl p-4 text-center 
      shadow-sm hover:shadow-xl transition duration-300"
    >
      <Avatar name={name} image={image} />

      <h4 className="text-md font-semibold text-gray-900">{name}</h4>
      <p className="text-sm text-gray-500">{role}</p>
    </motion.div>
  );
}

// 🔹 Section Title
function SectionTitle({ icon: Icon, title }) {
  return (
    <div className="text-center mb-12">
      <div className="flex justify-center mb-3 text-blue-600">
        <Icon size={30} />
      </div>
      <h2 className="text-3xl font-bold text-gray-900">{title}</h2>
    </div>
  );
}

// 🔹 DATA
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

// 🔹 MAIN
export default function About() {
  return (
    <div className="min-h-screen bg-gray-50 pt-20 pb-16 px-4">
      <div className="max-w-7xl mx-auto">

        {/* 🔥 HEADER */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            About DEVCLASH 🚀
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            A platform to innovate, compete and build real-world solutions.
          </p>
        </div>

        {/* 🔥 HOD */}
        <section className="mb-24">
          <SectionTitle icon={HiAcademicCap} title="Head of Department" />

          <div className="bg-white rounded-3xl shadow-xl p-6 md:p-10 flex flex-col md:flex-row items-center gap-10">

            {/* LEFT IMAGE */}
            <div className="w-full md:w-1/3 flex justify-center">
              <img
                src={upendraImg}
                alt="Dr Upendra Nath Tripathi"
                className="w-64 md:w-full h-72 md:h-80 object-cover object-top rounded-2xl shadow-md"
              />
            </div>

            {/* RIGHT CONTENT */}
            <div className="w-full md:w-2/3 text-center md:text-left">
              <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">
                Dr Upendra Nath Tripathi
              </h3>

              <p className="text-blue-600 font-medium mb-4">
                HOD of Computer Science Department, Deen Dayal Upadhyaya University, Gorakhpur
              </p>

              <p className="text-gray-600 leading-relaxed text-md">
                Leading the department with excellence and innovation, guiding students
                towards impactful careers in technology and research. His vision and
                leadership inspire a culture of learning, creativity, and real-world
                problem solving.
              </p>
            </div>

          </div>
        </section>

        {/* 🔥 SUPERVISION */}
        <section className="mb-20">
          <SectionTitle icon={HiShieldCheck} title="Under Supervision" />

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {supervisors.map((person) => (
              <PersonCard key={person.name} {...person} />
            ))}
          </div>
        </section>

        {/* 🔥 ORGANIZERS */}
        <section>
          <SectionTitle icon={HiStar} title="Organized By" />

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6">
            {organizers.map((person) => (
              <PersonCard key={person.name} {...person} />
            ))}
          </div>
        </section>

      </div>
    </div>
  );
}