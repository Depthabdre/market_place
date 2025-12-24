"use client";
import { motion } from "framer-motion";
import { User, Award, BookOpen } from "lucide-react";
import { teamMembers } from "@/lib/data";

export default function TeamPage() {
  // Group members by their specific Group (A, B, C, D) for better organization
  const groups = ["Group A", "Group B", "Group C", "Group D"];

  return (
    <main className="min-h-screen bg-slate-50 pt-24 pb-20">
      {/* HEADER */}
      <div className="container mx-auto px-4 text-center mb-16">
        <h1 className="text-4xl font-bold text-slate-900 mb-4">Meet Group 4</h1>
        <p className="text-lg text-slate-600">
          The interdisciplinary engineering team behind ReTex.
        </p>
      </div>

      {/* ADVISOR CARD */}
      <div className="container mx-auto px-4 mb-16">
        <div className="max-w-2xl mx-auto bg-white p-8 rounded-2xl shadow-sm border border-emerald-100 flex items-center gap-6">
          <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600">
            <Award className="w-10 h-10" />
          </div>
          <div>
            <h3 className="text-2xl font-bold text-slate-900">
              Mr. Kedir Mohammed
            </h3>
            <p className="text-emerald-600 font-medium">Project Advisor</p>
            <p className="text-slate-500 mt-2 text-sm">
              AASTU Faculty of Engineering
            </p>
          </div>
        </div>
      </div>

      {/* TEAM GRID */}
      <div className="container mx-auto px-4">
        {groups.map((groupName) => (
          <div key={groupName} className="mb-12">
            <h2 className="text-xl font-bold text-slate-400 border-b border-slate-200 pb-2 mb-6 uppercase tracking-wider">
              {groupName}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {teamMembers
                .filter((member) => member.group === groupName)
                .map((member, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm hover:border-emerald-200 transition-colors flex items-center gap-4"
                  >
                    <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center text-slate-400">
                      <User className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-900">
                        {member.name}
                      </h3>
                      <p className="text-sm text-slate-500">{member.role}</p>
                    </div>
                  </motion.div>
                ))}
            </div>
          </div>
        ))}
      </div>

      {/* PROPOSAL SPECS (Technical Credibility) */}
      <section className="container mx-auto px-4 mt-20">
        <div className="bg-slate-900 text-slate-300 rounded-3xl p-8 md:p-12">
          <div className="flex items-center gap-3 mb-8">
            <BookOpen className="text-emerald-400" />
            <h2 className="text-2xl font-bold text-white">
              Technical Specifications
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h4 className="text-white font-bold mb-2">Process Temp</h4>
              <p>250°C ± 2°C (Controlled via PID)</p>
            </div>
            <div>
              <h4 className="text-white font-bold mb-2">Input Material</h4>
              <p>Post-consumer PET Flakes (Washed)</p>
            </div>
            <div>
              <h4 className="text-white font-bold mb-2">Output</h4>
              <p>Continuous Polyester Filament</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
