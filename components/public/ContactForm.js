"use client";

import { useActionState } from "react";
import { submitInquiry } from "@/app/(public)/contact/actions";

const initialState = { error: null, success: false };

export default function ContactForm() {
  const [state, formAction, pending] = useActionState(submitInquiry, initialState);

  if (state?.success) {
    return (
      <div className="rounded-lg border border-neutral-200 bg-neutral-50 p-6 text-center">
        <p className="font-semibold">Thanks — your inquiry has been sent.</p>
        <p className="mt-1 text-sm text-neutral-600">
          We&apos;ll get back to you shortly.
        </p>
      </div>
    );
  }

  return (
    <form action={formAction} className="flex flex-col gap-4">
      <div>
        <label htmlFor="name" className="text-sm font-medium">
          Name
        </label>
        <input
          id="name"
          name="name"
          type="text"
          required
          className="mt-1 w-full rounded-md border border-neutral-300 px-3 py-2 text-sm focus:border-gold focus:outline-none"
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="age" className="text-sm font-medium">
            Age
          </label>
          <input
            id="age"
            name="age"
            type="number"
            min="1"
            required
            className="mt-1 w-full rounded-md border border-neutral-300 px-3 py-2 text-sm focus:border-gold focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="gender" className="text-sm font-medium">
            Gender
          </label>
          <select
            id="gender"
            name="gender"
            required
            defaultValue=""
            className="mt-1 w-full rounded-md border border-neutral-300 px-3 py-2 text-sm focus:border-gold focus:outline-none"
          >
            <option value="" disabled>
              Select...
            </option>
            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="other">Other</option>
            <option value="prefer_not_to_say">Prefer not to say</option>
          </select>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="proficiency" className="text-sm font-medium">
            Proficiency
          </label>
          <select
            id="proficiency"
            name="proficiency"
            required
            defaultValue=""
            className="mt-1 w-full rounded-md border border-neutral-300 px-3 py-2 text-sm focus:border-gold focus:outline-none"
          >
            <option value="" disabled>
              Select...
            </option>
            <option value="beginner">Beginner</option>
            <option value="intermediate">Intermediate</option>
            <option value="advanced">Advanced</option>
          </select>
        </div>
        <div>
          <label htmlFor="experience" className="text-sm font-medium">
            Experience
          </label>
          <select
            id="experience"
            name="experience"
            required
            defaultValue=""
            className="mt-1 w-full rounded-md border border-neutral-300 px-3 py-2 text-sm focus:border-gold focus:outline-none"
          >
            <option value="" disabled>
              Select...
            </option>
            <option value="0-1">0–1 year</option>
            <option value="1-3">1–3 years</option>
            <option value="3-7">3–7 years</option>
            <option value="7+">7+ years</option>
          </select>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="phone" className="text-sm font-medium">
            Contact Number
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            className="mt-1 w-full rounded-md border border-neutral-300 px-3 py-2 text-sm focus:border-gold focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="email" className="text-sm font-medium">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            className="mt-1 w-full rounded-md border border-neutral-300 px-3 py-2 text-sm focus:border-gold focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label htmlFor="reason" className="text-sm font-medium">
          What makes you want to join?{" "}
          <span className="font-normal text-neutral-400">(optional)</span>
        </label>
        <textarea
          id="reason"
          name="reason"
          rows={3}
          className="mt-1 w-full rounded-md border border-neutral-300 px-3 py-2 text-sm focus:border-gold focus:outline-none"
        />
      </div>

      <div>
        <label htmlFor="referral" className="text-sm font-medium">
          Where did you hear about us?{" "}
          <span className="font-normal text-neutral-400">(optional)</span>
        </label>
        <input
          id="referral"
          name="referral"
          type="text"
          className="mt-1 w-full rounded-md border border-neutral-300 px-3 py-2 text-sm focus:border-gold focus:outline-none"
        />
      </div>

      {state?.error && <p className="text-sm text-red-600">{state.error}</p>}

      <button
        type="submit"
        disabled={pending}
        className="mt-2 self-start rounded-md bg-black px-5 py-2.5 text-sm font-semibold text-white hover:bg-neutral-800 disabled:opacity-50"
      >
        {pending ? "Sending..." : "Send Inquiry"}
      </button>
    </form>
  );
}
