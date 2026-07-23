import ContactForm from "@/components/public/ContactForm";

export const metadata = {
  title: "Contact | NGZY Badminton",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6">
      <h1 className="text-3xl font-black tracking-tight sm:text-4xl">
        Get In Touch
      </h1>
      <p className="mt-4 text-neutral-600">
        Tell us a bit about yourself and we&apos;ll get back to you, or reach
        out directly through any of the channels below.
      </p>

      <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)]">
        <dl className="h-fit divide-y divide-neutral-200 rounded-lg border border-neutral-200">
          <div className="flex flex-col gap-1 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
            <dt className="text-sm font-medium text-neutral-500">Address</dt>
            <dd className="text-sm text-neutral-400 italic">
              [Add club address here]
            </dd>
          </div>
          <div className="flex flex-col gap-1 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
            <dt className="text-sm font-medium text-neutral-500">Email</dt>
            <dd className="text-sm text-neutral-400 italic">
              [Add contact email here]
            </dd>
          </div>
          <div className="flex flex-col gap-1 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
            <dt className="text-sm font-medium text-neutral-500">WhatsApp</dt>
            <dd className="text-sm">
              <a href="https://wa.me/6586889581" className="font-medium hover:text-gold">
                +65 8688 9581
              </a>
            </dd>
          </div>
          <div className="flex flex-col gap-1 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
            <dt className="text-sm font-medium text-neutral-500">Instagram</dt>
            <dd className="text-sm">
              <a
                href="https://instagram.com/ngzy_badminton"
                className="font-medium hover:text-gold"
              >
                @ngzy_badminton
              </a>
            </dd>
          </div>
          <div className="flex flex-col gap-1 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
            <dt className="text-sm font-medium text-neutral-500">TikTok</dt>
            <dd className="text-sm">
              <a
                href="https://tiktok.com/@ngzy.badminton"
                className="font-medium hover:text-gold"
              >
                @ngzy.badminton
              </a>
            </dd>
          </div>
        </dl>

        <div>
          <h2 className="text-lg font-bold">Send Us an Inquiry</h2>
          <div className="mt-4">
            <ContactForm />
          </div>
        </div>
      </div>

      <p className="mt-6 text-xs text-neutral-400">
        Note: no address or email was provided yet — replace the placeholders
        above once you have them.
      </p>
    </div>
  );
}
