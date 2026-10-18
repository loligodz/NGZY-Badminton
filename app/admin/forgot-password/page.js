import Logo from "@/components/Logo";
import ForgotPasswordForm from "./ForgotPasswordForm";

export const metadata = {
  title: "Forgot Password | NGZY Badminton",
};

export default async function ForgotPasswordPage({ searchParams }) {
  const { error } = await searchParams;

  return (
    <div className="flex min-h-screen items-center justify-center bg-neutral-50 px-4">
      <div className="w-full max-w-sm rounded-lg border border-neutral-200 bg-white p-8">
        <div className="flex justify-center">
          <Logo href="/" className="items-center" />
        </div>
        <h1 className="mt-6 text-center text-xl font-bold">Reset Password</h1>
        <ForgotPasswordForm linkError={Boolean(error)} />
      </div>
    </div>
  );
}
