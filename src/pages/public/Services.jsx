import React from 'react'
import {
  FileCheck,
  AlertCircle,
  Workflow,
  Bell,
  ShieldCheck,
  MessageCircle,
} from "lucide-react";

function Services() {
  return (
    <div>
      <section className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-6 md:px-8 text-center">
          <h1 className="text-4xl font-bold text-gray-900">
            Our Services
          </h1>
          <p className="mt-4 text-gray-600 max-w-3xl mx-auto">
            A comprehensive set of digital services designed to simplify
            city governance, improve transparency, and enhance citizen experience.
          </p>
        </div>
      </section>

      {/* ================= PERMIT SERVICES ================= */}
      <section className="bg-white py-24">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-12">
            Permit & Approval Services
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <FileCheck className="w-10 h-10 text-blue-600" />,
                title: "Online Permit Application",
                desc: "Apply for construction, business, event, parking, and utility permits digitally.",
              },
              {
                icon: <Workflow className="w-10 h-10 text-blue-600" />,
                title: "Approval Workflow",
                desc: "Automated routing through officers and senior authorities for faster approvals.",
              },
              {
                icon: <ShieldCheck className="w-10 h-10 text-blue-600" />,
                title: "Secure Document Handling",
                desc: "Upload, verify, and store documents securely with role-based access.",
              },
            ].map((item, index) => (
              <div
                key={index}
                className="border rounded-lg p-6 hover:shadow-md transition"
              >
                {item.icon}
                <h3 className="mt-4 text-lg font-semibold text-gray-900">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-gray-600 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= GRIEVANCE SERVICES ================= */}
      <section className="bg-gray-50 py-24">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-12">
            Public Grievance Management
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <AlertCircle className="w-10 h-10 text-blue-600" />,
                title: "Issue Reporting",
                desc: "Report road damage, garbage issues, water supply, streetlight faults, and more.",
              },
              {
                icon: <Workflow className="w-10 h-10 text-blue-600" />,
                title: "Department Assignment",
                desc: "Complaints are automatically routed to the appropriate department.",
              },
              {
                icon: <Bell className="w-10 h-10 text-blue-600" />,
                title: "Status Updates",
                desc: "Track progress and receive notifications until resolution.",
              },
            ].map((item, index) => (
              <div
                key={index}
                className="border rounded-lg p-6 hover:shadow-md transition bg-white"
              >
                {item.icon}
                <h3 className="mt-4 text-lg font-semibold text-gray-900">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-gray-600 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= PLATFORM FEATURES ================= */}
      <section className="bg-white py-24">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-12">
            Platform Capabilities
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <MessageCircle className="w-10 h-10 text-blue-600" />,
                title: "Citizen Chatbot Assistance",
                desc: "Get guidance on permits, documents, and application status through chatbot support.",
              },
              {
                icon: <Bell className="w-10 h-10 text-blue-600" />,
                title: "Notifications & Alerts",
                desc: "Receive timely updates via the platform for approvals and complaint progress.",
              },
              {
                icon: <ShieldCheck className="w-10 h-10 text-blue-600" />,
                title: "Role-Based Access Control",
                desc: "Secure access for citizens, officers, and administrators.",
              },
            ].map((item, index) => (
              <div
                key={index}
                className="border rounded-lg p-6 hover:shadow-md transition"
              >
                {item.icon}
                <h3 className="mt-4 text-lg font-semibold text-gray-900">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-gray-600 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default Services
