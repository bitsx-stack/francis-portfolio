import React from "react";
import {
  Smartphone,
  Globe,
  Mail,
  Phone,
  Calendar,
  Briefcase,
  Award,
  TrendingUp,
  CheckCircle,
  Users,
  Zap,
} from "lucide-react";

const ProfilePage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100 relative overflow-hidden">
      {/* Enhanced decorative background */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-20 left-20 w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
        <div className="absolute top-40 right-32 w-3 h-3 bg-blue-300 rounded-full"></div>
        <div className="absolute top-60 left-1/4 w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
        <div className="absolute bottom-40 right-1/4 w-3 h-3 bg-blue-300 rounded-full"></div>
        <div className="absolute bottom-60 left-1/3 w-2 h-2 bg-blue-400 rounded-full"></div>
        <div className="absolute top-1/3 right-20 w-2 h-2 bg-blue-300 rounded-full animate-pulse"></div>
        <div className="absolute top-1/2 left-1/2 w-2 h-2 bg-blue-400 rounded-full"></div>
        <div className="absolute bottom-20 right-40 w-3 h-3 bg-blue-300 rounded-full animate-pulse"></div>
        <div className="absolute top-10 left-1/2 w-2 h-2 bg-blue-400 rounded-full"></div>
        <div className="absolute bottom-10 left-40 w-2 h-2 bg-blue-300 rounded-full animate-pulse"></div>
      </div>

      {/* Gradient overlay lines */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-1/4 w-px h-full bg-gradient-to-b from-transparent via-blue-500 to-transparent"></div>
        <div className="absolute top-0 right-1/4 w-px h-full bg-gradient-to-b from-transparent via-blue-500 to-transparent"></div>
      </div>

      {/* Content */}
      <div className="relative max-w-6xl mx-auto px-6 py-12">
        {/* Header Section with Profile Image */}
        <div className="text-center mb-12">
          {/* Profile Image with enhanced design */}
          <div className="mb-8 flex justify-center">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-blue-800 rounded-full blur-2xl opacity-40 animate-pulse"></div>
              <div className="relative w-44 h-44 bg-gradient-to-br from-blue-600 via-blue-700 to-blue-900 rounded-full flex items-center justify-center shadow-2xl border-4 border-white ring-4 ring-blue-200">
                <img
                  src="/profile.png"
                  alt="Francis Davis"
                  className="w-full h-full rounded-full object-cover"
                />
              </div>
              {/* Verified badge */}
              <div className="absolute bottom-2 right-2 bg-green-500 rounded-full p-2 border-4 border-white shadow-lg">
                <CheckCircle className="w-6 h-6 text-white" />
              </div>
            </div>
          </div>

          <h1 className="text-6xl font-bold text-blue-900 mb-3 tracking-tight">
            Francis Davis
          </h1>
          <p className="text-2xl text-blue-700 font-semibold mb-2">
            Senior Software Developer
          </p>
          <p className="text-lg text-blue-600 mb-4">
            System Analyst - eMedical Medical Resource (EMR-HIMS)
          </p>

          {/* Current Focus */}
          <div className="bg-gradient-to-r from-blue-600 via-blue-700 to-blue-800 text-white px-8 py-5 rounded-2xl shadow-2xl inline-block mb-6 transform hover:scale-105 transition-transform">
            <p className="text-xs font-bold tracking-wider mb-2 text-blue-200">
              🚀 CURRENT FOCUS
            </p>
            <p className="text-xl font-bold">
              AI Revolutions in Healthcare | Innovations & Research
            </p>
            <p className="text-blue-100 text-base mt-2 flex items-center justify-center gap-2">
              <Zap className="w-4 h-4" />
              AI-Tailored Solutions • Efficiency & Effectiveness
            </p>
          </div>

          <div className="flex flex-wrap justify-center items-center gap-4 text-blue-600 mb-4">
            <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-lg shadow">
              <Briefcase className="w-5 h-5" />
              <span className="text-sm font-medium">
                CEO, Bits Informatics Limited
              </span>
            </div>
            <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-lg shadow">
              <Briefcase className="w-5 h-5" />
              <span className="text-sm font-medium">
                COO, Jovast Informatics Limited
              </span>
            </div>
          </div>

          <div className="flex items-center justify-center gap-2 text-blue-700 bg-blue-100 px-6 py-3 rounded-full inline-flex shadow-md">
            <Calendar className="w-5 h-5" />
            <span className="text-base font-bold">
              8 Years of Excellence Since 2017
            </span>
          </div>
        </div>

        {/* Value Proposition Banner */}
        <div className="bg-gradient-to-r from-green-600 to-emerald-700 text-white rounded-2xl shadow-2xl p-6 mb-12 border-l-8 border-green-400">
          <div className="flex items-start gap-4">
            <TrendingUp className="w-12 h-12 flex-shrink-0 mt-1" />
            <div>
              <h3 className="text-2xl font-bold mb-2">Why Work With Me?</h3>
              <p className="text-green-50 leading-relaxed">
                Proven track record in delivering cutting-edge healthcare IT
                solutions to Tanzania's leading medical institutions. Combining
                8 years of software development expertise with deep healthcare
                domain knowledge and forward-thinking AI integration. I deliver
                solutions that transform healthcare delivery, improve patient
                outcomes, and drive operational efficiency.
              </p>
            </div>
          </div>
        </div>

        {/* Core Competencies */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <div className="bg-gradient-to-br from-blue-600 to-blue-800 text-white p-8 rounded-2xl shadow-xl transform hover:scale-105 transition-transform">
            <Globe className="w-12 h-12 mb-4" />
            <h3 className="text-2xl font-bold mb-3">Web Technologies</h3>
            <p className="text-blue-50 leading-relaxed">
              Modern, scalable web applications using React, TypeScript, and
              cutting-edge frameworks.
            </p>
          </div>
          <div className="bg-gradient-to-br from-blue-600 to-blue-800 text-white p-8 rounded-2xl shadow-xl transform hover:scale-105 transition-transform">
            <Smartphone className="w-12 h-12 mb-4" />
            <h3 className="text-2xl font-bold mb-3">Mobile Solutions</h3>
            <p className="text-blue-50 leading-relaxed">
              Cross-platform mobile apps with seamless user experiences across
              iOS and Android.
            </p>
          </div>
          <div className="bg-gradient-to-br from-blue-600 to-blue-800 text-white p-8 rounded-2xl shadow-xl transform hover:scale-105 transition-transform">
            <Award className="w-12 h-12 mb-4" />
            <h3 className="text-2xl font-bold mb-3">Healthcare IT</h3>
            <p className="text-blue-50 leading-relaxed">
              Specialized EMR/HIMS systems for hospitals with AI-powered
              innovations.
            </p>
          </div>
        </div>

        {/* Technical Consultancy */}
        <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-2xl p-10 mb-12 border-t-4 border-blue-600">
          <div className="flex items-center justify-center gap-3 mb-6">
            <Users className="w-8 h-8 text-blue-600" />
            <h2 className="text-3xl font-bold text-blue-900 text-center">
              Trusted by Leading Healthcare Institutions
            </h2>
          </div>
          <p className="text-blue-700 text-center mb-8 text-lg">
            Providing expert healthcare IT solutions and technical consultancy
            across Tanzania
          </p>
          <div className="grid md:grid-cols-3 gap-5">
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-5 rounded-xl text-center border-2 border-blue-300 shadow-md transform hover:scale-105 transition-transform">
              <p className="font-bold text-blue-900 text-lg">ORCI</p>
              <p className="text-sm text-blue-700 font-medium">
                Ocean Road Cancer Institute
              </p>
            </div>
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-5 rounded-xl text-center border-2 border-blue-300 shadow-md transform hover:scale-105 transition-transform">
              <p className="font-bold text-blue-900 text-lg">MOI</p>
              <p className="text-sm text-blue-700 font-medium">
                Muhimbili Orthopedic Institute
              </p>
            </div>
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-5 rounded-xl text-center border-2 border-blue-300 shadow-md transform hover:scale-105 transition-transform">
              <p className="font-bold text-blue-900 text-lg">
                Kibong'oto Hospital
              </p>
              <p className="text-sm text-blue-700 font-medium">
                Healthcare Systems
              </p>
            </div>
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-5 rounded-xl text-center border-2 border-blue-300 shadow-md transform hover:scale-105 transition-transform">
              <p className="font-bold text-blue-900 text-lg">ALMC</p>
              <p className="text-sm text-blue-700 font-medium">
                Arusha Lutheran Medical Center
              </p>
            </div>
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-5 rounded-xl text-center border-2 border-blue-300 shadow-md transform hover:scale-105 transition-transform">
              <p className="font-bold text-blue-900 text-lg">Chato Hospital</p>
              <p className="text-sm text-blue-700 font-medium">
                Medical Systems
              </p>
            </div>
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-5 rounded-xl text-center border-2 border-blue-300 shadow-md transform hover:scale-105 transition-transform">
              <p className="font-bold text-blue-900 text-lg">
                Mirembe National Hospital
              </p>
              <p className="text-sm text-blue-700 font-medium">Healthcare IT</p>
            </div>
          </div>
        </div>

        {/* Pricing Section */}
        <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-2xl p-10 mb-12 border-t-4 border-blue-600">
          <h2 className="text-4xl font-bold text-blue-900 mb-3 text-center">
            Investment in Excellence
          </h2>
          <p className="text-blue-600 text-center mb-8">
            Transparent pricing for world-class solutions
          </p>

          <div className="space-y-8">
            {/* New Projects */}
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-gradient-to-br from-blue-600 to-blue-800 p-8 rounded-2xl shadow-xl border-4 border-blue-300">
                <div className="bg-white/20 rounded-lg px-4 py-2 inline-block mb-4">
                  <h4 className="text-lg font-bold text-white">
                    With Client Wireframes
                  </h4>
                </div>
                <div className="space-y-3 text-white">
                  <p className="flex justify-between items-center text-lg">
                    <span className="text-blue-100">Mobile Application:</span>
                    <span className="font-bold text-2xl">5M TZS</span>
                  </p>
                  <p className="flex justify-between items-center text-lg">
                    <span className="text-blue-100">Cross-Platform Suite:</span>
                    <span className="font-bold text-2xl">8M TZS</span>
                  </p>
                </div>
              </div>

              <div className="bg-gradient-to-br from-blue-700 to-blue-900 p-8 rounded-2xl shadow-xl border-4 border-blue-400">
                <div className="bg-white/20 rounded-lg px-4 py-2 inline-block mb-4">
                  <h4 className="text-lg font-bold text-white">
                    Complete Design & Development
                  </h4>
                </div>
                <div className="space-y-3 text-white">
                  <p className="flex justify-between items-center text-lg">
                    <span className="text-blue-100">Mobile Application:</span>
                    <span className="font-bold text-2xl">6M TZS</span>
                  </p>
                  <p className="flex justify-between items-center text-lg">
                    <span className="text-blue-100">Cross-Platform Suite:</span>
                    <span className="font-bold text-2xl">10M TZS</span>
                  </p>
                </div>
              </div>
            </div>

            {/* Feature Updates */}
            <div className="bg-gradient-to-r from-emerald-600 to-green-700 text-white p-7 rounded-2xl shadow-xl border-l-8 border-emerald-400">
              <p className="text-xl font-semibold">
                <span className="text-emerald-100">
                  Existing System Feature Updates:
                </span>
                <span className="font-bold text-2xl ml-3">500,000 TZS</span>
                <span className="text-emerald-100 text-base ml-2">
                  per feature
                </span>
              </p>
            </div>

            {/* Key Terms */}
            <div className="bg-blue-50 p-7 rounded-2xl border-2 border-blue-300">
              <h4 className="text-xl font-bold text-blue-900 mb-4 flex items-center gap-2">
                <CheckCircle className="w-6 h-6" />
                Professional Terms & Commitment
              </h4>
              <div className="grid md:grid-cols-2 gap-4">
                <ul className="space-y-3 text-blue-800">
                  <li className="flex items-start gap-2">
                    <span className="text-blue-600 font-bold">✓</span>
                    <span>Multi-platform architecture exclusively</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-600 font-bold">✓</span>
                    <span>Core development with premium quality</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-600 font-bold">✓</span>
                    <span>Strict timeline adherence</span>
                  </li>
                </ul>
                <ul className="space-y-3 text-blue-800">
                  <li className="flex items-start gap-2">
                    <span className="text-blue-600 font-bold">✓</span>
                    <span>Advanced integrations available</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-600 font-bold">✓</span>
                    <span>Scalable, future-proof solutions</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-600 font-bold">✓</span>
                    <span>Payment-linked delivery guarantee</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="bg-gradient-to-r from-blue-700 via-blue-800 to-blue-900 text-white rounded-3xl shadow-2xl p-12 mb-10 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600 rounded-full blur-3xl opacity-30"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-500 rounded-full blur-3xl opacity-30"></div>

          <div className="relative">
            <h2 className="text-4xl font-bold mb-4 text-center">
              Ready to Transform Your Vision?
            </h2>
            <p className="text-center text-blue-100 text-xl mb-8 max-w-3xl mx-auto leading-relaxed">
              Let's collaborate to build innovative, AI-powered solutions that
              drive real business value. From concept to deployment, I deliver
              excellence at every stage.
            </p>
            <div className="flex flex-wrap justify-center gap-6">
              <a
                href="mailto:valorbeam.info@gmail.com"
                className="flex items-center gap-3 bg-white text-blue-700 px-8 py-4 rounded-xl font-bold text-lg hover:bg-blue-50 transition-all shadow-xl hover:shadow-2xl transform hover:scale-105"
              >
                <Mail className="w-6 h-6" />
                Email Me Now
              </a>
              <a
                href="tel:+255712186930"
                className="flex items-center gap-3 bg-emerald-500 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-emerald-600 transition-all shadow-xl hover:shadow-2xl transform hover:scale-105"
              >
                <Phone className="w-6 h-6" />
                Call Today
              </a>
            </div>
            <p className="text-center mt-6 text-blue-200 text-sm">
              ⚡ Fast response guaranteed • Available for immediate engagement
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center text-blue-600 bg-white/50 rounded-xl py-6 px-4">
          <p className="font-semibold text-lg">
            © 2026 Francis Davis • Software Development Excellence
          </p>
          <p className="text-sm text-blue-500 mt-2">
            Bits Informatics Limited | Jovast Informatics Limited
          </p>
          <p className="text-xs text-blue-400 mt-3">
            Driving Innovation in Healthcare Technology Across Tanzania
          </p>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
