'use client'

import { useState } from "react"

export default function FeedbackPage() {
  const [success, setSuccess] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()

    const form = e.target
    const feedback = {
      organization: form.organization.value,
      message: form.message.value,
      date: new Date().toLocaleString(),
    }

    const existing =
      JSON.parse(localStorage.getItem("client_feedbacks")) || []

    existing.push(feedback)
    localStorage.setItem("client_feedbacks", JSON.stringify(existing))

    form.reset()
    setSuccess(true)
    setTimeout(() => setSuccess(false), 3000)
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-slate-950 to-slate-900 px-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md bg-slate-900/90 backdrop-blur p-8 rounded-2xl shadow-2xl border border-slate-800"
      >
        <h1 className="text-3xl font-bold text-white text-center">
          Client Feedback
        </h1>
        <p className="text-slate-400 text-sm text-center mt-2 mb-6">
          How was your experience working with  
          <span className="text-emerald-400 font-medium">
            {" "}Tarun Mehra Development Services
          </span>
          ?
        </p>

        <input
          name="organization"
          placeholder="Organization / Company Name"
          required
          className="w-full mb-4 px-4 py-3 rounded-xl bg-slate-800 text-white outline-none focus:ring-2 focus:ring-emerald-500"
        />

        <textarea
          name="message"
          placeholder="Share your experience..."
          required
          rows={5}
          className="w-full mb-5 px-4 py-3 rounded-xl bg-slate-800 text-white outline-none focus:ring-2 focus:ring-emerald-500 resize-none"
        />

        <button
          type="submit"
          className="w-full py-3 rounded-xl bg-linear-to-r from-emerald-500 to-green-600 text-white font-semibold tracking-wide hover:scale-[1.02] transition"
        >
          Submit Feedback
        </button>

        {success && (
          <p className="text-emerald-400 text-center mt-4">
            Thank you for your valuable feedback 🙏
          </p>
        )}
      </form>
    </div>
  )
}
