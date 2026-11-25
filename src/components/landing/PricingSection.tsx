"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Check, Shield } from "lucide-react";
import { PRICING_PLANS } from "@/lib/constants";

export function PricingSection() {
  return (
    <section
      id="pricing"
      className="relative z-10 py-24 sm:py-32 px-4 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto"
        >
          <span className="font-mono text-xs uppercase tracking-[0.24em] text-[#00f0ff]">
            05 // Fair Creator Quotas
          </span>
          <h2 className="mt-3 font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
            Start Free.{" "}
            <span className="bg-gradient-to-r from-[#ff2e93] to-[#00f0ff] bg-clip-text text-transparent">
              Pay Only When You Scale.
            </span>
          </h2>
          <p className="mt-4 text-white/70 text-base sm:text-lg leading-relaxed">
            Our Free tier gives you{" "}
            <span className="text-white font-semibold">
              exactly 3 successful downloads per calendar month
            </span>
            —previews, trims, and failed renders never count against your limit.
          </p>
        </motion.div>

        <div className="mt-14 grid gap-6 lg:grid-cols-3 items-stretch">
          {PRICING_PLANS.map((plan, index) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, delay: index * 0.1 }}
              className={`relative flex flex-col justify-between rounded-3xl p-7 sm:p-8 vice-glass transition-all duration-300 ${
                plan.highlighted
                  ? "border border-[#ff2e93]/60 shadow-[0_0_50px_rgba(255,46,147,0.2)]"
                  : "border border-white/10 hover:border-white/25"
              }`}
            >
              {plan.badge && (
                <span className="absolute -top-3.5 right-6 rounded-full bg-gradient-to-r from-[#ff2e93] to-[#a855f7] px-3.5 py-1 font-mono text-[10px] font-bold uppercase tracking-widest text-white shadow-[0_0_20px_rgba(255,46,147,0.5)]">
                  {plan.badge}
                </span>
              )}

              <div>
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-2xl font-extrabold text-white">
                    {plan.name}
                  </h3>
                  <span className="rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-[11px] text-[#00f0ff]">
                    {plan.maxResolution}
                  </span>
                </div>
                <p className="mt-2 text-sm text-white/65">{plan.tagline}</p>

                <div className="mt-6 pb-6 border-b border-white/10">
                  <div className="font-display text-4xl font-extrabold text-white">
                    {plan.priceMonthlyLabel}
                  </div>
                  <p className="mt-1.5 font-mono text-xs text-[#ff85c0]">
                    {plan.downloadsPerMonthLabel}
                  </p>
                </div>

                <ul className="mt-6 space-y-3">
                  {plan.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2.5 text-sm text-white/75"
                    >
                      <Check className="h-4 w-4 shrink-0 text-[#00f0ff] mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8">
                {plan.id === "free" ? (
                  <Link
                    href="/dashboard"
                    className="block w-full text-center rounded-xl border border-[#00f0ff]/50 bg-[#00f0ff]/10 py-3.5 text-sm font-bold text-white transition-all hover:bg-[#00f0ff]/20"
                  >
                    Preview Free Quota in Studio
                  </Link>
                ) : (
                  <button
                    type="button"
                    disabled
                    className="w-full rounded-xl border border-white/10 bg-white/5 py-3.5 text-sm font-semibold text-white/50 cursor-not-allowed"
                  >
                    Available in Billing Phase
                  </button>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-8 mx-auto max-w-3xl rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-4 flex items-center justify-center gap-3 text-xs text-white/60 text-center"
        >
          <Shield className="h-4 w-4 shrink-0 text-[#00f0ff]" />
          <span>
            Paid plans and Stripe/Razorpay billing integration will be wired in
            a later phase—Phase 1 is 100% free local UI &amp; architecture setup.
          </span>
        </motion.div>
      </div>
    </section>
  );
}
