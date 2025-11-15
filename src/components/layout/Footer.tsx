import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useQuery } from "@tanstack/react-query";
import { aboutUsStorage } from "@/lib/localStorage";
import {
  Facebook,
  Twitter,
  Instagram,
  Youtube,
  Phone,
  Mail,
  MapPin,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import { PolicyDialog } from "@/components/PolicyDialog";

export const Footer = () => {
  const { t } = useTranslation();

  const { data: aboutContent } = useQuery({
    queryKey: ["aboutUs"],
    queryFn: () => aboutUsStorage.get(),
  });
  const [policyDialog, setPolicyDialog] = useState<
    "privacy" | "terms" | "refund" | null
  >(null);

  return (
    <>
      <PolicyDialog
        open={policyDialog !== null}
        onOpenChange={(open) => !open && setPolicyDialog(null)}
        type={policyDialog || "privacy"}
      />
      <footer className="bg-[#E8DDD0] text-[#5C4033]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
            {/* Gaushala - Brand Section */}
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-[#B85C3C] rounded-full flex items-center justify-center">
                  <span className="text-white text-xl">🐄</span>
                </div>
                <h3 className="font-bold text-xl">Gaushala</h3>
              </div>
              <p className="text-sm leading-relaxed">
                {aboutContent?.footerDescription ||
                  "Dedicated to the service and protection of sacred cows. Providing pure, organic cow-based products and promoting Vedic traditions."}
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="font-bold text-lg mb-4">Quick Links</h3>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <Link
                    to="/shop"
                    className="hover:text-[#B85C3C] transition-colors"
                  >
                    Shop Products
                  </Link>
                </li>
                <li>
                  <Link
                    to="/events"
                    className="hover:text-[#B85C3C] transition-colors"
                  >
                    Events
                  </Link>
                </li>
                <li>
                  <Link
                    to="/gallery"
                    className="hover:text-[#B85C3C] transition-colors"
                  >
                    Gallery
                  </Link>
                </li>
                <li>
                  <Link
                    to="/blog"
                    className="hover:text-[#B85C3C] transition-colors"
                  >
                    Blog
                  </Link>
                </li>
                <li>
                  <Link
                    to="/donate"
                    className="hover:text-[#B85C3C] transition-colors"
                  >
                    Donate
                  </Link>
                </li>
                <li>
                  <Link
                    to="/faq"
                    className="hover:text-[#B85C3C] transition-colors"
                  >
                    FAQ
                  </Link>
                </li>
                <li>
                  <Link
                    to="/contact"
                    className="hover:text-[#B85C3C] transition-colors"
                  >
                    Contact Us
                  </Link>
                </li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h3 className="font-bold text-lg mb-4">Contact</h3>
              <ul className="space-y-3 text-sm">
                <li className="flex items-center gap-2">
                  <Phone className="h-4 w-4 text-[#B85C3C]" />
                  <span>+91 98765 43210</span>
                </li>
                <li className="flex items-center gap-2">
                  <Mail className="h-4 w-4 text-[#B85C3C]" />
                  <span>info@gaushala.org</span>
                </li>
                <li className="flex items-start gap-2">
                  <MapPin className="h-4 w-4 text-[#B85C3C] mt-0.5 flex-shrink-0" />
                  <span>Village Road, District State, India - 123456</span>
                </li>
              </ul>

              <div className="flex gap-3 mt-6">
                <a href="#" className="hover:text-[#B85C3C] transition-colors">
                  <Youtube className="h-5 w-5" />
                </a>
                <a href="#" className="hover:text-[#B85C3C] transition-colors">
                  <Instagram className="h-5 w-5" />
                </a>
                <a href="#" className="hover:text-[#B85C3C] transition-colors">
                  <Facebook className="h-5 w-5" />
                </a>
                <a href="#" className="hover:text-[#B85C3C] transition-colors">
                  <Twitter className="h-5 w-5" />
                </a>
              </div>
            </div>

            {/* Bank Details with QR */}
            <div>
              <h3 className="font-bold text-lg mb-4">Bank Details</h3>
              <div className="text-sm space-y-2 mb-4">
                <p>
                  <span className="font-semibold">Name:</span> Gaushala Trust
                </p>
                <p>
                  <span className="font-semibold">A/C No:</span> 1234567890
                </p>
                <p>
                  <span className="font-semibold">IFSC:</span> GAUS0001234
                </p>
                <p>
                  <span className="font-semibold">Branch:</span> Main Branch
                </p>
                <p>
                  <span className="font-semibold">Bank:</span> Gaushala Bank
                </p>
              </div>
              <div className="mt-4">
                <p className="text-sm font-semibold mb-2">Scan to Pay</p>
                <div className="w-32 h-32 bg-white border border-[#B85C3C]/20 rounded-lg flex items-center justify-center">
                  <span className="text-xs text-center text-muted-foreground">
                    QR Code
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="mt-12 pt-6 border-t border-[#5C4033]/20 flex flex-col sm:flex-row justify-between items-center gap-4 text-sm">
            <p>© 2025 Gaushala. All rights reserved.</p>
            <div className="flex gap-6">
              <button
                onClick={() => setPolicyDialog("privacy")}
                className="hover:text-[#B85C3C] transition-colors cursor-pointer"
              >
                Privacy Policy
              </button>
              <button
                onClick={() => setPolicyDialog("terms")}
                className="hover:text-[#B85C3C] transition-colors cursor-pointer"
              >
                Terms of Service
              </button>
              <button
                onClick={() => setPolicyDialog("refund")}
                className="hover:text-[#B85C3C] transition-colors cursor-pointer"
              >
                Refund Policy
              </button>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};
