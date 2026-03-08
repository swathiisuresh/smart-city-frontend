import React from 'react'
import { HiArrowRight } from "react-icons/hi";

function Contact() {
  return (
    <div>
      <section className="min-h-screen bg-[#F4F4F4] text-[#0C0502] font-sans antialiased flex items-center">
      <div className="max-w-7xl mx-auto w-full px-8 lg:px-24 py-24 grid grid-cols-1 lg:grid-cols-12 gap-20">

        {/* ================= LEFT: CONTENT ================= */}
        <div className="lg:col-span-5 flex flex-col justify-center">
          <span className="text-[10px] uppercase tracking-[0.5em] text-[#A75020] font-mono mb-6">
            Get In Touch
          </span>

          <h2 className="text-5xl font-serif italic tracking-tighter leading-none mb-8">
            Let’s build a <br /> smarter city.
          </h2>

          <p className="text-xs uppercase tracking-widest text-gray-500 leading-relaxed max-w-sm">
            Whether it’s permits, grievances, or digital infrastructure —
            our team is here to help streamline civic experiences.
          </p>

          <div className="mt-16 space-y-6 text-[11px] uppercase tracking-[0.3em] text-gray-400">
            <p>
              Email <br />
              <span className="text-black tracking-normal normal-case">
                support@smartcity.gov
              </span>
            </p>
            <p>
              Phone <br />
              <span className="text-black tracking-normal normal-case">
                +91 98765 43210
              </span>
            </p>
            <p>
              Office <br />
              <span className="text-black tracking-normal normal-case">
                City Digital Services, Municipal HQ
              </span>
            </p>
          </div>
        </div>

        {/* ================= RIGHT: CONTACT FORM ================= */}
        <div className="lg:col-span-7 bg-white px-12 py-16">
          <header className="mb-16">
            <span className="text-[10px] uppercase tracking-[0.4em] text-gray-400 font-bold block mb-2">
              Contact Form
            </span>
            <h3 className="text-4xl font-serif italic tracking-tight">
              Send a message
            </h3>
          </header>

          <form className="space-y-14">
            {/* NAME */}
            <div className="group">
              <label className="text-[10px] uppercase tracking-[0.2em] text-gray-400 font-bold group-focus-within:text-[#A75020] transition-colors">
                Full Name
              </label>
              <input
                type="text"
                className="w-full bg-transparent border-b border-black/10 py-4 outline-none focus:border-[#A75020] transition-all text-sm font-light"
                placeholder="Your name"
              />
            </div>

            {/* EMAIL */}
            <div className="group">
              <label className="text-[10px] uppercase tracking-[0.2em] text-gray-400 font-bold group-focus-within:text-[#A75020] transition-colors">
                Email Address
              </label>
              <input
                type="email"
                className="w-full bg-transparent border-b border-black/10 py-4 outline-none focus:border-[#A75020] transition-all text-sm font-light"
                placeholder="name@example.com"
              />
            </div>

            {/* MESSAGE */}
            <div className="group">
              <label className="text-[10px] uppercase tracking-[0.2em] text-gray-400 font-bold group-focus-within:text-[#A75020] transition-colors">
                Message
              </label>
              <textarea
                rows="4"
                className="w-full bg-transparent border-b border-black/10 py-4 outline-none focus:border-[#A75020] transition-all text-sm font-light resize-none"
                placeholder="Describe your concern or query"
              />
            </div>

            {/* SUBMIT */}
            <div className="pt-8">
              <button
                type="submit"
                className="px-16 py-5 bg-[#0C0502] text-white text-[10px] uppercase tracking-[0.35em] font-bold hover:bg-[#A75020] transition-all duration-500 flex items-center gap-4"
              >
                Send Message <HiArrowRight className="text-lg" />
              </button>
            </div>
          </form>

          {/* LEGAL NOTE */}
          <p className="mt-24 text-[9px] uppercase tracking-[0.4em] text-gray-300 leading-loose max-w-md">
            All messages are securely stored and routed to the appropriate
            municipal department for review.
          </p>
        </div>

      </div>
    </section>
    </div>
  )
}

export default Contact
