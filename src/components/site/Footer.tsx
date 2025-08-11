import { Link } from "react-router-dom";
import { Facebook, Instagram, Youtube, Mail } from "lucide-react";

const Footer = () => {
  return (
    <footer className="mt-16 border-t bg-background">
      <div className="container grid gap-8 py-10 md:grid-cols-3">
        <div>
          <h3 className="text-lg font-semibold">Grace Community Church</h3>
          <p className="mt-2 text-sm text-muted-foreground">
            A welcoming church family seeking to love God, love people, and serve
            our community.
          </p>
        </div>
        <div>
          <h4 className="text-sm font-semibold">Quick Links</h4>
          <nav className="mt-3 flex flex-col gap-2 text-sm">
            <Link className="story-link w-fit" to="/about">About</Link>
            <Link className="story-link w-fit" to="/services">Services</Link>
            <Link className="story-link w-fit" to="/events">Events</Link>
            <Link className="story-link w-fit" to="/sermons">Sermons</Link>
            <Link className="story-link w-fit" to="/contact">Contact</Link>
          </nav>
        </div>
        <div>
          <h4 className="text-sm font-semibold">Connect</h4>
          <div className="mt-3 flex gap-3">
            <a href="#" aria-label="Facebook" className="hover-scale text-muted-foreground hover:text-primary">
              <Facebook className="size-5" />
            </a>
            <a href="#" aria-label="Instagram" className="hover-scale text-muted-foreground hover:text-primary">
              <Instagram className="size-5" />
            </a>
            <a href="#" aria-label="YouTube" className="hover-scale text-muted-foreground hover:text-primary">
              <Youtube className="size-5" />
            </a>
            <a href="#" aria-label="Email" className="hover-scale text-muted-foreground hover:text-primary">
              <Mail className="size-5" />
            </a>
          </div>
        </div>
      </div>
      <div className="border-t py-6">
        <div className="container flex flex-col items-center justify-between gap-4 text-xs text-muted-foreground md:flex-row">
          <p>&copy; {new Date().getFullYear()} Grace Community Church. All rights reserved.</p>
          <p>
            Built with love. <a className="story-link" href="/">Home</a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
