"use server";

import { sendTelegramMessage } from "@/lib/telegram";

const GENDER_LABELS = {
  male: "Male",
  female: "Female",
  other: "Other",
  prefer_not_to_say: "Prefer not to say",
};

const PROFICIENCY_LABELS = {
  beginner: "Beginner",
  intermediate: "Intermediate",
  advanced: "Advanced",
};

const EXPERIENCE_LABELS = {
  "0-1": "0–1 year",
  "1-3": "1–3 years",
  "3-7": "3–7 years",
  "7+": "7+ years",
};

function escapeHtml(str) {
  return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

export async function submitInquiry(prevState, formData) {
  const name = formData.get("name")?.toString().trim();
  const age = formData.get("age")?.toString().trim();
  const gender = formData.get("gender")?.toString();
  const proficiency = formData.get("proficiency")?.toString();
  const experience = formData.get("experience")?.toString();
  const phone = formData.get("phone")?.toString().trim();
  const email = formData.get("email")?.toString().trim();
  const reason = formData.get("reason")?.toString().trim();
  const referral = formData.get("referral")?.toString().trim();

  if (!name) return { error: "Name is required." };

  const ageNum = Number(age);
  if (!age || !Number.isFinite(ageNum) || ageNum <= 0) {
    return { error: "Enter a valid age." };
  }
  if (!GENDER_LABELS[gender]) return { error: "Select a gender." };
  if (!PROFICIENCY_LABELS[proficiency]) return { error: "Select a proficiency level." };
  if (!EXPERIENCE_LABELS[experience]) return { error: "Select your experience." };
  if (!phone) return { error: "Contact number is required." };
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { error: "Enter a valid email." };
  }

  const lines = [
    "📋 <b>New Inquiry — NGZY Badminton</b>",
    `Name: ${escapeHtml(name)}`,
    `Age: ${escapeHtml(age)}`,
    `Gender: ${GENDER_LABELS[gender]}`,
    `Proficiency: ${PROFICIENCY_LABELS[proficiency]}`,
    `Experience: ${EXPERIENCE_LABELS[experience]}`,
    `Phone: ${escapeHtml(phone)}`,
    `Email: ${escapeHtml(email)}`,
  ];
  if (reason) lines.push(`Why join: ${escapeHtml(reason)}`);
  if (referral) lines.push(`Heard from: ${escapeHtml(referral)}`);

  try {
    await sendTelegramMessage(lines.join("\n"));
  } catch (err) {
    console.error("Failed to send inquiry to Telegram:", err);
    return {
      error: "Something went wrong sending your inquiry. Please try WhatsApp instead.",
    };
  }

  return { success: true };
}
