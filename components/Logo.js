import Link from "next/link";

// Text placeholder until /public/logo.png is added, then swap this for:
// <Image src="/logo.png" alt="NGZY Badminton" width={..} height={..} />
export default function Logo({ href = "/", className = "" }) {
  return (
    <Link href={href} className={`flex flex-col leading-none shrink-0 ${className}`}>
      <span className="text-2xl font-black tracking-tight">
        NG<span className="text-gold">ZY</span>
      </span>
      <span className="text-[10px] font-medium tracking-[0.3em] text-neutral-500">
        ATTITUDE
      </span>
    </Link>
  );
}
