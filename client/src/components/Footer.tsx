/* Footer Component - Minimalist Technical Design
   Contact information and social links
*/

import { Mail, Phone, Github, Linkedin, ExternalLink } from "lucide-react";
import { personalInfo } from "@/lib/portfolioData";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-card border-t border-border mt-20">
      <div className="container py-12">
        {/* Divider Accent */}
        <div className="w-16 h-0.5 bg-gradient-to-r from-accent to-transparent mb-8"></div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-bold text-foreground mb-4">Contact</h3>
            <div className="space-y-3">
              <a
                href={`mailto:${personalInfo.email}`}
                className="flex items-center gap-2 text-muted-foreground hover:text-accent transition-colors"
              >
                <Mail className="w-4 h-4" />
                <span className="text-sm">{personalInfo.email}</span>
              </a>
              <a
                href={`tel:${personalInfo.phone}`}
                className="flex items-center gap-2 text-muted-foreground hover:text-accent transition-colors"
              >
                <Phone className="w-4 h-4" />
                <span className="text-sm">{personalInfo.phone}</span>
              </a>
            </div>
          </div>

          {/* Social Links */}
          <div>
            <h3 className="text-lg font-bold text-foreground mb-4">Social</h3>
            <div className="space-y-3">
              <a
                href="https://github.com/duongdoandanghoc"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-muted-foreground hover:text-accent transition-colors"
              >
                <Github className="w-4 h-4" />
                <span className="text-sm">GitHub</span>
                <ExternalLink className="w-3 h-3" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-muted-foreground hover:text-accent transition-colors"
              >
                <Linkedin className="w-4 h-4" />
                <span className="text-sm">LinkedIn</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>

          {/* Location */}
          <div>
            <h3 className="text-lg font-bold text-foreground mb-4">Location</h3>
            <p className="text-muted-foreground text-sm">{personalInfo.location}</p>
          </div>
        </div>

        {/* Bottom Divider */}
        <div className="border-t border-border pt-8">
          <p className="text-center text-muted-foreground text-sm">
            © {currentYear} Đoàn Dương. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
