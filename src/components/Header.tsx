import Link from "next/link";
import { Navigation } from "./Navigation";

type HeaderProps = {
  siteName: string;
};

export function Header({ siteName }: HeaderProps) {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link href="/" className="logo" aria-label={siteName}>
          {siteName}
        </Link>
        <Navigation />
      </div>
    </header>
  );
}
