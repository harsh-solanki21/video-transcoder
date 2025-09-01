import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import Logo from "@/public/logo.png";

const Header = () => {
  return (
    <header className="sticky top-0 z-50 border-b border-white/5 bg-black/40 backdrop-blur supports-[backdrop-filter]:bg-black/30">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-3">
          <Image
            src={Logo}
            alt="Video Transcoder logo"
            className="h-11 w-auto"
            priority
          />
          <span className="sr-only">Transcoder</span>
        </Link>

        <nav className="hidden items-center gap-7 text-sm text-white/80 md:flex">
          <Link href="#features" className="hover:text-white">
            Features
          </Link>
          <Link href="#formats" className="hover:text-white">
            Formats
          </Link>
          <Link href="#workflow" className="hover:text-white">
            Workflow
          </Link>
          <Link href="#contact" className="hover:text-white">
            Contact
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          <Button
            variant="ghost"
            className="text-white/80 hover:text-white"
            asChild
          >
            <Link href="/auth/signin">Sign in</Link>
          </Button>
          <Button
            className="bg-emerald-500 text-black hover:bg-emerald-400"
            asChild
          >
            <Link href="/auth/signin">Get Started</Link>
          </Button>
        </div>
      </div>
    </header>
  );
};

export default Header;
