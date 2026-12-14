import Link from "next/link";
import { Home } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#151312] text-white flex items-center justify-center p-8">
      <div className="flex flex-col items-center text-center max-w-md">
        <p className="text-[96px] font-bold leading-none tracking-tight text-[rgba(182,180,189,0.2)]">
          404
        </p>
        <h1 className="text-[32px] font-bold text-white mt-2 mb-2">
          Page Not Found
        </h1>
        <p className="text-[#998f8f] mb-8">
          The page you&apos;re looking for doesn&apos;t exist or may have been moved.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[8px] bg-[#f46c38] hover:bg-[#e25d2b] text-white text-[14px] font-semibold transition-colors"
        >
          <Home className="h-4 w-4" />
          Go to Home
        </Link>
      </div>
    </div>
  );
}
