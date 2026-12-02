"use client"

import type { FormEvent } from "react"
import { ArrowUpRight } from "lucide-react"

export function InvestorSection() {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const formData = new FormData(event.currentTarget)
    const subject = `Marssurge ${formData.get("interest")} enquiry`
    const body = [
      `Name: ${formData.get("name")}`,
      `Email: ${formData.get("email")}`,
      `Organization: ${formData.get("organization") || "Not provided"}`,
      `Enquiry type: ${formData.get("interest")}`,
      "",
      "Message:",
      `${formData.get("message")}`,
    ].join("\n")

    window.location.href = `mailto:marssurge01@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  }

  return (
    <section id="investors" className="relative py-16 md:py-20">
      <div className="container mx-auto px-4">
        <div className="glass-panel mx-auto max-w-3xl rounded-2xl p-6 md:p-8">
          <div className="mb-6">
            <h2 className="mb-2 text-2xl font-bold text-foreground md:text-3xl">
              Investors &amp; Partnerships
            </h2>
            <p className="text-zinc-400">
              Tell us what you’re interested in and the team will follow up.
            </p>
          </div>

          <form className="space-y-5" onSubmit={handleSubmit}>
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block text-sm text-zinc-300">
                Name <span className="text-[#FF6536]">*</span>
                <input
                  required
                  name="name"
                  autoComplete="name"
                  className="mt-2 w-full rounded-xl border border-zinc-700 bg-zinc-950/60 px-4 py-3 text-foreground placeholder:text-zinc-600 focus:border-[#FF6536] focus:outline-none focus:ring-2 focus:ring-[#FF6536]/20"
                  placeholder="Your name"
                />
              </label>
              <label className="block text-sm text-zinc-300">
                Email <span className="text-[#FF6536]">*</span>
                <input
                  required
                  type="email"
                  name="email"
                  autoComplete="email"
                  className="mt-2 w-full rounded-xl border border-zinc-700 bg-zinc-950/60 px-4 py-3 text-foreground placeholder:text-zinc-600 focus:border-[#FF6536] focus:outline-none focus:ring-2 focus:ring-[#FF6536]/20"
                  placeholder="you@company.com"
                />
              </label>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block text-sm text-zinc-300">
                Organization <span className="text-zinc-500">(optional)</span>
                <input
                  name="organization"
                  autoComplete="organization"
                  className="mt-2 w-full rounded-xl border border-zinc-700 bg-zinc-950/60 px-4 py-3 text-foreground placeholder:text-zinc-600 focus:border-[#FF6536] focus:outline-none focus:ring-2 focus:ring-[#FF6536]/20"
                  placeholder="Company or fund"
                />
              </label>
              <label className="block text-sm text-zinc-300">
                Enquiry type <span className="text-[#FF6536]">*</span>
                <select
                  required
                  name="interest"
                  defaultValue=""
                  className="mt-2 w-full rounded-xl border border-zinc-700 bg-zinc-950/60 px-4 py-3 text-foreground focus:border-[#FF6536] focus:outline-none focus:ring-2 focus:ring-[#FF6536]/20"
                >
                  <option value="" disabled>Select one</option>
                  <option value="Company investment">Company investment</option>
                  <option value="Strategic partnership">Strategic partnership</option>
                  <option value="$MAG information">$MAG information</option>
                  <option value="Other">Other</option>
                </select>
              </label>
            </div>

            <label className="block text-sm text-zinc-300">
              Message <span className="text-[#FF6536]">*</span>
              <textarea
                required
                name="message"
                rows={4}
                maxLength={2000}
                className="mt-2 w-full resize-y rounded-xl border border-zinc-700 bg-zinc-950/60 px-4 py-3 text-foreground placeholder:text-zinc-600 focus:border-[#FF6536] focus:outline-none focus:ring-2 focus:ring-[#FF6536]/20"
                placeholder="What would you like to discuss?"
              />
            </label>

            <button
              type="submit"
              className="inline-flex items-center rounded-xl bg-[#FF6536] px-5 py-3 font-semibold text-[#18181b] transition-colors hover:bg-[#D64A1F]"
            >
              Continue to email
              <ArrowUpRight className="ml-2 h-4 w-4" />
            </button>

          </form>
        </div>
      </div>
    </section>
  )
}
