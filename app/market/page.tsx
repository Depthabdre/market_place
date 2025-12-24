"use client";
import { motion } from "framer-motion";
import { ShoppingBag, Tag, Briefcase, MapPin } from "lucide-react";
import { products, jobs } from "@/lib/data";
import Link from "next/link";
import Image from "next/image"; // <--- Import Image component

export default function MarketPage() {
  return (
    <main className="min-h-screen bg-slate-50 pt-24 pb-20">
      {/* 1. MARKET HEADER */}
      <div className="container mx-auto px-4 mb-16 text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
          Sustainable <span className="text-emerald-600">Marketplace</span>
        </h1>
        <p className="text-lg text-slate-600 max-w-2xl mx-auto">
          Every product here starts as waste in Addis Ababa. We transform PET
          bottles into high-value textiles.
        </p>
      </div>

      {/* 2. PRODUCT GRID */}
      <section className="container mx-auto px-4 mb-24">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow border border-slate-100 group"
            >
              {/* IMAGE SECTION (Updated with Next.js Image) */}
              <div className="h-64 relative overflow-hidden bg-slate-100">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 33vw"
                />

                {/* Floating Badge */}
                <div className="absolute top-4 right-4 bg-emerald-600/90 backdrop-blur-sm text-white text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1 shadow-md z-10">
                  <Tag className="w-3 h-3" /> {product.bottles} Bottles Recycled
                </div>
              </div>

              {/* CARD CONTENT */}
              <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h3 className="font-bold text-xl text-slate-900">
                      {product.name}
                    </h3>
                    <p className="text-sm text-slate-500">{product.category}</p>
                  </div>
                  <span className="font-semibold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-lg">
                    {product.price}
                  </span>
                </div>

                <button className="w-full mt-4 bg-slate-900 text-white py-3 rounded-xl font-medium hover:bg-emerald-600 transition-colors flex items-center justify-center gap-2">
                  <ShoppingBag className="w-4 h-4" /> Add to Cart
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 3. JOB OPPORTUNITIES */}
      <section className="bg-slate-900 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 border-b border-slate-700 pb-8 gap-4">
            <div>
              <span className="text-emerald-400 font-bold uppercase tracking-wider text-sm">
                Careers
              </span>
              <h2 className="text-3xl md:text-4xl font-bold mt-2">
                Join the Revolution
              </h2>
              <p className="text-slate-400 mt-2">
                Help us scale our impact from prototype to production.
              </p>
            </div>
            <Link
              href="mailto:jobs@retex-aastu.edu.et"
              className="text-white border border-slate-600 px-6 py-2 rounded-full hover:bg-slate-800 transition-colors"
            >
              View All Openings
            </Link>
          </div>

          <div className="grid gap-6">
            {jobs.map((job) => (
              <div
                key={job.id}
                className="bg-slate-800 p-8 rounded-2xl hover:bg-slate-750 transition-colors border border-slate-700 flex flex-col md:flex-row justify-between items-center gap-6"
              >
                <div>
                  <h3 className="text-xl font-bold text-white mb-2">
                    {job.title}
                  </h3>
                  <div className="flex flex-wrap gap-4 text-sm text-slate-400">
                    <span className="flex items-center gap-1">
                      <Briefcase className="w-4 h-4" /> {job.type}
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPin className="w-4 h-4" /> {job.location}
                    </span>
                  </div>
                  <p className="text-slate-300 mt-4 max-w-xl">{job.desc}</p>
                </div>
                <Link
                  href={`mailto:apply@retex.com?subject=Application for ${job.title}`}
                  className="px-6 py-3 bg-emerald-600 text-white rounded-full font-bold hover:bg-emerald-500 transition-colors whitespace-nowrap"
                >
                  Apply Now
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
