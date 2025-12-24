"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Zap, Globe, Recycle, Thermometer } from "lucide-react";
import { impactStats, processSteps } from "@/lib/data";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50">
      {/* 1. HERO SECTION */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
        <div className="container mx-auto px-4 z-10 text-center max-w-4xl relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block py-1 px-3 rounded-full bg-emerald-100 text-emerald-700 text-sm font-semibold mb-6">
              AASTU IETP Project • Group 4
            </span>
            <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 tracking-tight leading-tight mb-6">
              From{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-500">
                Plastic Waste
              </span>{" "}
              <br />
              To Sustainable Fashion.
            </h1>
            <p className="text-xl text-slate-600 mb-8 max-w-2xl mx-auto">
              We engineer the technology to transform discarded PET bottles into
              high-quality polyester fiber, driving Ethiopias circular economy.
            </p>

            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link
                href="/market"
                className="px-8 py-4 bg-emerald-600 text-white rounded-full font-bold text-lg hover:bg-emerald-700 transition-all flex items-center justify-center gap-2 shadow-lg shadow-emerald-200"
              >
                Browse Products <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                href="/team"
                className="px-8 py-4 bg-white text-slate-700 border border-slate-200 rounded-full font-bold text-lg hover:bg-slate-50 transition-all"
              >
                Meet the Engineers
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Abstract Background Element */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-gradient-to-b from-emerald-50 to-transparent rounded-full blur-3xl -z-10 opacity-60" />
      </section>

      {/* 2. IMPACT DASHBOARD */}
      <section className="py-20 bg-slate-900 text-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Engineering for Impact</h2>
            <p className="text-slate-400">Measured against SDG Goals 9 & 13</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {impactStats.map((stat, index) => (
              <motion.div
                key={stat.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="p-6 rounded-2xl bg-slate-800 border border-slate-700 hover:border-emerald-500/50 transition-colors"
              >
                <div className="w-12 h-12 bg-emerald-900/50 rounded-lg flex items-center justify-center mb-4 text-emerald-400">
                  {stat.icon === "Zap" && <Zap />}
                  {stat.icon === "Recycle" && <Recycle />}
                  {stat.icon === "Thermometer" && <Thermometer />}
                  {stat.icon === "Globe" && <Globe />}
                </div>
                <div className="text-4xl font-bold text-white mb-2">
                  {stat.value}
                </div>
                <div className="text-sm text-slate-400 uppercase tracking-wide font-medium">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. ENGINEERING PROCESS */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              The Conversion Process
            </h2>
            <p className="text-lg text-slate-600">
              Our proprietary mechanical extrusion system turns trash into
              treasure in 5 engineering steps.
            </p>
          </div>

          <div className="relative">
            {/* Connection Line */}
            <div className="hidden md:block absolute top-12 left-0 w-full h-0.5 bg-slate-100 z-0" />

            <div className="grid grid-cols-1 md:grid-cols-5 gap-6 relative z-10">
              {processSteps.map((step, index) => (
                <div
                  key={index}
                  className="flex flex-col items-center text-center group"
                >
                  <div className="w-24 h-24 rounded-full bg-white border-4 border-emerald-50 text-emerald-600 flex items-center justify-center font-bold text-2xl shadow-sm mb-6 group-hover:border-emerald-500 transition-colors duration-300">
                    {step.step}
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2">
                    {step.title}
                  </h3>
                  <p className="text-sm text-slate-500 leading-relaxed px-2">
                    {step.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. CALL TO ACTION */}
      <section className="py-20 bg-emerald-600">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to see the output?
          </h2>
          <p className="text-emerald-100 text-lg mb-8 max-w-2xl mx-auto">
            Explore the marketplace to see the clothing and fiber spools
            produced by our engineering prototype.
          </p>
          <Link
            href="/market"
            className="inline-flex items-center gap-2 bg-white text-emerald-800 px-8 py-4 rounded-full font-bold hover:bg-emerald-50 transition-colors shadow-lg"
          >
            Visit Marketplace <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </main>
  );
}
