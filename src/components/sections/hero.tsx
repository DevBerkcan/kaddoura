"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ChevronDown, ArrowRight, Star } from "lucide-react";
import { ParticleCanvas } from "@/components/three/particle-canvas";
import { MagneticButton } from "@/components/motion/magnetic-button";
import { IMAGES, STATS } from "@/lib/constants";

/** Nur zeitliche Staffelung, kein Ausblenden: Inhalte sind ohne JavaScript sichtbar. */
const stagger = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15, delayChildren: 0.3 },
  },
};

/** Bewegung ohne Ausblenden, damit Buttons und Hinweise sofort sichtbar sind. */
const fadeUp = {
  hidden: { y: 30 },
  visible: {
    y: 0,
    transition: { duration: 1, ease: [0.22, 1, 0.36, 1] },
  },
};

/** Für H1 und Einleitung: Bewegung ohne Ausblenden, damit der Text sofort sichtbar ist. */
const slideUpVisible = {
  hidden: { y: 24 },
  visible: {
    y: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] as const },
  },
};

function AnimatedStat({
  end,
  suffix,
  label,
}: {
  end: number;
  suffix: string;
  label: string;
}) {
  // Endwert direkt im Server-HTML: Crawler und KI-Systeme sehen keine „0“.
  return (
    <div>
      <div className="font-display text-4xl font-extrabold text-brand-tertiary leading-none">
        {end}
        <span className="text-xl text-brand-primary/80 ">{suffix}</span>
      </div>
      <div className="font-body text-[11px] font-medium text-brand-neutral/70 tracking-wide uppercase mt-1.5">
        {label}
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-[#f0f4f8] via-[#e8eef4] to-[#f5f7fa] text-[var(--text-body)] ">
      <ParticleCanvas />

      {/* Volvo XC90 — large, right-aligned */}
      <motion.div
        // Ohne Opacity-0-Start: das Bild ist ab dem ersten Paint sichtbar (LCP).
        initial={{ x: 80, scale: 0.95 }}
        animate={{ x: 0, scale: 1 }}
        transition={{ duration: 1.4, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="absolute right-[-8%] bottom-[-5%] w-[65%] h-[85%] z-[1]"
      >
        <Image
          src={IMAGES.heroCar}
          alt="Volvo XC90 Gebrauchtwagen bei Autocenter Kaddoura in Wuppertal"
          fill
          priority
          className="object-contain object-right-bottom"
          sizes="65vw"
        />
        {/* Left fade so text stays legible */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#e8eef4] via-[#e8eef4]/40 to-transparent pointer-events-none" />
        {/* Subtle bottom fade */}
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#f0f4f8]/80 to-transparent pointer-events-none" />
      </motion.div>

      {/* Decorative circles */}
      <div className="absolute top-[8%] right-[10%] w-[450px] h-[450px] border border-brand-primary/10 rounded-full " />
      <div className="absolute bottom-[-15%] left-[-8%] w-[600px] h-[600px] border border-brand-primary/10 rounded-full " />

      {/* Bottom fade to page bg */}
      <div className="absolute bottom-0 left-0 right-0 h-[200px] bg-gradient-to-t from-[#f0f4f8] to-transparent z-[3]" />

      {/* Content */}
      <motion.div
        variants={stagger}
        initial="hidden"
        animate="visible"
        className="relative z-[4] max-w-[1200px] mx-auto px-6 sm:px-10 w-full pt-36 pb-24"
      >
        <motion.h1
          variants={slideUpVisible}
          className="font-display font-extrabold text-brand-tertiary leading-[1.04] mt-3 max-w-[900px] [hyphens:manual]"
          // Mindestens 36 px, damit „Gebrauchtwagen“ auf 390 px Breite ohne Umbruch im Wort passt.
          style={{ fontSize: "clamp(36px, 5.4vw, 72px)" }}
        >
          <span className="md:whitespace-nowrap">Junge Volvo-Jahres- und</span>{" "}
          <br />
          <span className="bg-gradient-to-r from-brand-tertiary to-brand-primary/60 bg-clip-text text-transparent ">
            Gebrauchtwagen in Wuppertal
          </span>
        </motion.h1>

        <motion.p
          variants={slideUpVisible}
          className="font-body text-[var(--text-muted)] max-w-[560px] leading-[1.6] mt-5 mb-8"
          style={{ fontSize: "clamp(14px, 1.4vw, 16px)" }}
        >
          Das Autocenter Kaddoura in Wuppertal-Elberfeld ist seit über 25 Jahren
          Ihr Partner für junge Volvo-Jahreswagen und hochwertige Gebrauchtwagen –
          mit persönlichem Service, fairer Inzahlungnahme und Probefahrt direkt
          vor Ort.
        </motion.p>

        <motion.div variants={fadeUp} className="flex gap-3.5 flex-wrap">
          <MagneticButton href="/fahrzeuge" variant="inverted">
            Aktuelle Fahrzeuge ansehen <ArrowRight size={15} />
          </MagneticButton>
          <MagneticButton href="/kontakt" variant="ghost">
            Probefahrt / Termin vereinbaren
          </MagneticButton>
        </motion.div>

        {/* Rating badges */}
        <motion.div variants={fadeUp} className="flex gap-4 mt-9 flex-wrap">
          {[
            { rating: "4.5/5", platform: "Google", sub: "320+ Bewertungen" },
            { rating: "4.5/5", platform: "Mobile.de", sub: "Top Händler" },
          ].map((badge) => (
            <div
              key={badge.platform}
              className="flex items-center gap-2.5 px-4 py-2.5 bg-white/[0.18] rounded-lg border border-[var(--border)] backdrop-blur-sm "
            >
              <div className="flex gap-0.5">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Star
                    key={i}
                    size={12}
                    fill={i <= 4 ? "#FFD166" : "transparent"}
                    color="#FFD166"
                  />
                ))}
              </div>
              <div>
                <div className="font-display text-[13px] font-bold text-brand-tertiary ">
                  {badge.rating}{" "}
                  <span className="font-normal text-brand-neutral/70 ">
                    auf {badge.platform}
                  </span>
                </div>
                <div className="font-body text-[10px] text-brand-neutral/70 ">
                  {badge.sub}
                </div>
              </div>
            </div>
          ))}
        </motion.div>

        {/* Animated counters */}
        <motion.div variants={fadeUp} className="flex flex-wrap gap-x-12 gap-y-6 mt-12">
          {STATS.map((stat) => (
            <AnimatedStat
              key={stat.label}
              end={stat.end}
              suffix={stat.suffix}
              label={stat.label}
            />
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.4 }}
        transition={{ delay: 2.5 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-[4] flex flex-col items-center gap-1.5 animate-bobble"
      >
        <span className="font-body text-[10px] font-medium tracking-[0.15em] uppercase text-brand-neutral/60 ">
          Entdecken
        </span>
        <ChevronDown size={16} className="text-brand-neutral/50 " />
      </motion.div>
    </section>
  );
}
