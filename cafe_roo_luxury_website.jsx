import React from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

export default function CafeRooWebsite() {
  return (
    <div className="bg-[#0f0f0f] text-white font-sans">
      {/* HERO */}
      <section className="h-screen flex flex-col justify-center items-center text-center px-6">
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-7xl font-bold tracking-tight"
        >
          Cafe Roo
        </motion.h1>
        <p className="mt-6 text-lg md:text-xl text-gray-300 max-w-xl">
          A cozy, aesthetic cafe experience in Quezon City — where every sip,
          every bite, and every moment is crafted to make you stay longer.
        </p>
        <div className="mt-8 flex gap-4">
          <Button className="rounded-2xl px-6 py-3 text-lg">View Menu</Button>
          <Button variant="outline" className="rounded-2xl px-6 py-3 text-lg">
            Reserve a Table
          </Button>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section className="py-20 px-6 max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="text-4xl font-semibold mb-6">More Than Coffee</h2>
          <p className="text-gray-300 leading-relaxed">
            Cafe Roo isn’t just a place to grab coffee — it’s an experience.
            From beautifully curated interiors to picture-perfect pastries and
            handcrafted drinks, every visit feels like a moment worth staying
            for.
          </p>
        </div>
        <div className="bg-gray-800 h-80 rounded-2xl" />
      </section>

      {/* HIGHLIGHTS */}
      <section className="py-20 px-6 bg-[#141414]">
        <h2 className="text-4xl font-semibold text-center mb-12">
          Customer Favorites
        </h2>
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {[
            "Carrot Cake",
            "Oat Milk Latte",
            "Korean Garlic Bread",
            "Tiramisu Cake",
            "Beef Tapa",
            "Pesto Pasta",
          ].map((item) => (
            <div
              key={item}
              className="bg-gray-800 p-6 rounded-2xl hover:scale-105 transition"
            >
              <h3 className="text-xl font-medium">{item}</h3>
              <p className="text-gray-400 mt-2">
                Loved by guests for its flavor and presentation.
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* SOCIAL PROOF */}
      <section className="py-20 px-6 max-w-5xl mx-auto">
        <h2 className="text-4xl font-semibold text-center mb-12">
          What People Say
        </h2>
        <div className="grid md:grid-cols-2 gap-8">
          {[
            "Cafe Roo is such a vibe. Cozy aesthetic and great coffee — perfect for chill nights.",
            "One of the most beautiful cafés in QC. Everything feels curated and intentional.",
            "Great pastries, fast service, and a place you’ll want to stay longer in.",
            "Perfect spot to work or study with Wi-Fi and a relaxing atmosphere.",
          ].map((review, i) => (
            <div key={i} className="bg-gray-800 p-6 rounded-2xl">
              <p className="text-gray-300">“{review}”</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6 text-center bg-gradient-to-r from-gray-900 to-black">
        <h2 className="text-4xl font-semibold mb-6">
          Stay Longer. Come Back Sooner.
        </h2>
        <p className="text-gray-400 mb-8">
          Visit Cafe Roo today and experience the vibe everyone is talking about.
        </p>
        <Button className="rounded-2xl px-8 py-4 text-lg">
          Get Directions
        </Button>
      </section>

      {/* FOOTER */}
      <footer className="py-10 text-center text-gray-500 text-sm">
        © {new Date().getFullYear()} Cafe Roo. All rights reserved.
      </footer>
    </div>
  );
}
