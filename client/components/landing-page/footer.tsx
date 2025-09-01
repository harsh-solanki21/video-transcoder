import Link from "next/link";

const Footer = () => {
  return (
    <footer className="border-t border-white/10">
      <div className="container mx-auto flex flex-col items-center justify-between gap-4 px-4 py-8 text-sm text-white/60 md:flex-row">
        <p>
          © {new Date().getFullYear()} Video Transcoder. All rights reserved.
        </p>
        <nav className="flex gap-6">
          <Link href="#" className="hover:text-white">
            Status
          </Link>
          <Link href="#" className="hover:text-white">
            Docs
          </Link>
          <Link href="#" className="hover:text-white">
            Privacy
          </Link>
          <Link href="#" className="hover:text-white">
            Terms
          </Link>
        </nav>
      </div>
    </footer>
  );
};

export default Footer;
