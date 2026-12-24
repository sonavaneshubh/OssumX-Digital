import { ArrowUpRight } from "lucide-react";
import { BrandMark } from "./BrandMark";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main section-wrap">
        <div className="footer-brand">
          <a className="brand-lockup" href="#home" aria-label="OSSUMX DIGITAL home">
            <BrandMark />
          </a>
          <p className="footer-tagline">Think Big. Build Smart. Grow Together.</p>
        </div>
        <div className="footer-column">
          <h2>EXPLORE</h2>
          <a href="#about">About</a>
          <a href="#services">Services</a>
          <a href="#work">Our Work</a>
          <a href="#team">Our Team</a>
        </div>
        <div className="footer-column">
          <h2>CAPABILITIES</h2>
          <a href="#services">Web &amp; App Development</a>
          <a href="#services">AI &amp; Automation</a>
          <a href="#services">Design &amp; Production</a>
          <a href="#services">Marketing &amp; SEO</a>
        </div>
        <div className="footer-column footer-socials">
          <h2>GET IN TOUCH</h2>
          <p className="footer-invite">Have a project in mind? Tell us what you want to build.</p>
          <a className="footer-contact-link" href="#contact">
            Start a conversation <ArrowUpRight size={15} />
          </a>
        </div>
      </div>
      <div className="footer-bottom section-wrap">
        <span>© {new Date().getFullYear()} OSSUMX DIGITAL. All rights reserved.</span>
        <span className="footer-bottom-note">
          CREATIVE TECHNOLOGY STUDIO · THINK BIG. BUILD SMART.
        </span>
        <a href="#home">Back to top ↑</a>
      </div>
    </footer>
  );
}
