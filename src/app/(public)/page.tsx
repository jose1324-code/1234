'use client'

import Link from "next/link"
import { motion, useScroll, useSpring } from "framer-motion"

export default function LandingPage() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  })

  return (
    <div className="relative overflow-hidden bg-white text-gray-900">
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 to-indigo-600 z-[100]"
        style={{ scaleX }}
      />

      {/* Floating Background Blobs */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <motion.div
          animate={{ x: [0, 100, -100, 0], y: [0, -50, 50, 0] }}
          transition={{ duration: 20, repeat: Infinity }}
          className="absolute w-96 h-96 bg-blue-300 rounded-full blur-3xl opacity-20 top-10 left-10"
        />
        <motion.div
          animate={{ x: [0, -120, 120, 0], y: [0, 60, -60, 0] }}
          transition={{ duration: 25, repeat: Infinity }}
          className="absolute w-96 h-96 bg-indigo-400 rounded-full blur-3xl opacity-20 bottom-10 right-10"
        />
      </div>

      {/* ================= NAVBAR ================= */}
      <header className="fixed top-0 w-full z-50 backdrop-blur-md bg-white/70 border-b">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-blue-600 flex items-center gap-2">
            <span className="text-xl">⚕️</span> CareNova
          </h1>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
            <a href="#home">Home</a>
            <a href="#solutions">Features</a>
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
            <Link href="/login" className="px-4 py-2 border rounded-lg">
              Login
            </Link>
            <Link
              href="/register"
              className="relative px-6 py-3 rounded-xl font-medium text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-indigo-600 hover:to-blue-600 transition-all duration-500 shadow-lg hover:shadow-2xl"
            >
              Get Started
            </Link>
          </nav>
        </div>
      </header>

      {/* ================= HERO ================= */}
      <section id="home" className="pt-32 pb-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-5xl font-bold leading-tight">
              The Healthcare Revolution Starts
              <span className="text-blue-600"> Here</span>
            </h2>

            <p className="mt-6 text-lg text-gray-600">
              CareNova is an AI-powered healthcare platform that empowers
              patients with intelligent insights, making healthcare accessible,
              understandable, and actionable.
            </p>

            <div className="mt-8 flex gap-4">
              <Link
                href="/register"
                className="relative px-6 py-3 rounded-xl font-medium text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-indigo-600 hover:to-blue-600 transition-all duration-500 shadow-lg hover:shadow-2xl"
              >
                Get Early Access
              </Link>

              <Link
                href="#about"
                className="border px-6 py-3 rounded-lg hover:bg-gray-100"
              >
                Learn More
              </Link>
            </div>

            <div className="flex gap-12 mt-12 text-blue-600 font-bold text-lg">
              <div>
                100+ <p className="text-gray-500 text-sm">Beta Testers</p>
              </div>
              <div>
                6M+ <p className="text-gray-500 text-sm">Reports Analyzed</p>
              </div>
              <div>
                98% <p className="text-gray-500 text-sm">Accuracy</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="bg-blue-100 p-8 rounded-2xl shadow-xl"
          >
            <h3 className="font-semibold text-lg mb-4">
              AI Healthcare Platform
            </h3>

            <ul className="space-y-3 text-gray-700">
              <li>✓ Medical Report Analysis</li>
              <li>✓ Drug Information & Pricing</li>
              <li>✓ Symptom Checker</li>
              <li>✓ Health Risk Prediction</li>
              <li>✓ Mental Health Chatbot</li>
              <li>✓ Secure Doctor Access</li>
            </ul>
          </motion.div>

        </div>
      </section>

      {/* ================= SOLUTIONS ================= */}
      <section id="solutions" className="py-24">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h3 className="text-4xl font-bold">
            Solutions to <span className="text-blue-600">Real Healthcare Problems</span>
          </h3>

          <div className="grid md:grid-cols-3 gap-8 mt-16">

            {[
              "Medical Report Analyzer",
              "Drug Information & Pricing",
              "Symptom Checker",
              "Health Risk Prediction",
              "Mental Health Chatbot",
              "Secure Doctor Access"
            ].map((item, index) => (
              <motion.div
                key={index}
                whileHover={{ y: -8, scale: 1.05 }}
                transition={{ type: "spring", stiffness: 200 }}
                className="p-8 rounded-2xl backdrop-blur-lg bg-white/60 border border-white/40 shadow-xl hover:shadow-2xl transition"
              >
                <h4 className="font-semibold text-lg mb-3 text-blue-600">
                  {item}
                </h4>
                <p className="text-gray-600 text-sm">
                  AI-driven intelligent solution designed to simplify complex healthcare processes.
                </p>
              </motion.div>
            ))}

          </div>
        </div>
      </section>

      {/* ================= WHY CHOOSE ================= */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h3 className="text-3xl font-bold">Why Choose CareNova?</h3>

          <div className="grid md:grid-cols-3 gap-8 mt-16">

            {[
              "AI Powered",
              "User Friendly",
              "Privacy First",
              "Always Available",
              "Continuously Learning",
              "Professional Grade"
            ].map((item, index) => (
              <motion.div
                key={index}
                whileHover={{ y: -8 }}
                transition={{ type: "spring", stiffness: 200 }}
              >
                <div className="p-6 rounded-2xl backdrop-blur-lg bg-white/60 border border-white/40 shadow-xl hover:shadow-2xl transition">
                  <h4 className="font-semibold text-blue-600">{item}</h4>
                </div>
              </motion.div>
            ))}

          </div>
        </div>
      </section>

      {/* ================= PROBLEM ================= */}
      <section className="py-24">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h3 className="text-4xl font-bold mb-16">
            Transforming Healthcare with <span className="text-blue-600">AI Innovation</span>
          </h3>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              "Medical Report Confusion",
              "Medication Management",
              "Delayed Health Intervention",
              "Communication Gaps"
            ].map((problem, index) => (
              <motion.div
                key={index}
                whileHover={{ y: -8 }}
                transition={{ type: "spring", stiffness: 200 }}
              >
                <div className="p-8 rounded-2xl backdrop-blur-lg bg-white/60 border border-white/40 shadow-xl hover:shadow-2xl transition">
                  <h4 className="font-semibold text-red-500 mb-2">
                    {problem}
                  </h4>
                  <p className="text-gray-600 text-sm">
                    AI-powered solution delivering clarity and actionable medical insights.
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= VISION & MISSION ================= */}
      <section id="about" className="py-24 bg-blue-50">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-8">
          <motion.div whileHover={{ y: -8 }} transition={{ type: "spring", stiffness: 200 }}>
            <div className="p-8 rounded-2xl backdrop-blur-lg bg-white/60 border border-white/40 shadow-xl hover:shadow-2xl transition">
              <h3 className="text-xl font-bold mb-4">Our Vision</h3>
              <p className="text-gray-600 text-sm">
                A world where every individual has instant access to intelligent healthcare insights and early detection tools.
              </p>
            </div>
          </motion.div>

          <motion.div whileHover={{ y: -8 }} transition={{ type: "spring", stiffness: 200 }}>
            <div className="p-8 rounded-2xl backdrop-blur-lg bg-white/60 border border-white/40 shadow-xl hover:shadow-2xl transition">
              <h3 className="text-xl font-bold mb-4">Our Mission</h3>
              <p className="text-gray-600 text-sm">
                To build the most intuitive AI-powered healthcare platform that makes advanced medical intelligence accessible to everyone.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ================= CORE VALUES ================= */}
      <section className="py-24">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h3 className="text-3xl font-bold mb-12">Our Core Values</h3>

          <div className="_grid_ md:grid-cols-4 gap-8">
            {["Patient First", "Innovation", "Simplicity", "Impact"].map((value, index) => (
              <motion.div
                key={index}
                whileHover={{ y: -8 }}
                transition={{ type: "spring", stiffness: 200 }}
              >
                <div className="p-6 rounded-2xl backdrop-blur-lg bg-white/60 border border-white/40 shadow-xl hover:shadow-2xl transition">
                  <h4 className="font-semibold text-blue-600">{value}</h4>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= FOOTER ================= */}
      <footer className="py-10 bg-gray-900 text-gray-400 text-center text-sm">
        © {new Date().getFullYear()} CareNova. All rights reserved.
      </footer>

    </div>
  )
}