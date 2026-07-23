import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-neutral-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <div className="flex flex-col gap-6 sm:flex-row sm:justify-between">
          <div>
            <p className="text-lg font-black tracking-tight">
              NG<span className="text-gold">ZY</span> BADMINTON
            </p>
            <p className="mt-1 text-xs tracking-[0.3em] text-neutral-500">
              ATTITUDE
            </p>
          </div>

          <div className="flex flex-col gap-1 text-sm text-neutral-600">
            <a href="https://wa.me/6586889581" className="hover:text-black">
              WhatsApp: +65 8688 9581
            </a>
            <a
              href="https://instagram.com/ngzy_badminton"
              className="hover:text-black"
            >
              Instagram: @ngzy_badminton
            </a>
            <a
              href="https://tiktok.com/@ngzy.badminton"
              className="hover:text-black"
            >
              TikTok: @ngzy.badminton
            </a>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-2 border-t border-neutral-200 pt-4 text-xs text-neutral-400 sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {new Date().getFullYear()} NGZY Badminton. All rights reserved.</p>
          <Link href="/admin/login" className="hover:text-neutral-600">
            Staff Login
          </Link>
        </div>
      </div>
    </footer>
  );
}
