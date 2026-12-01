import { Link } from "react-router-dom";
import { Mail, Instagram, Youtube, Phone, MapPin } from "lucide-react";
import DetoolLogo from "@/components/DetoolLogo";
import BookCallLink from "@/components/BookCallLink";
import { BUSINESS_NAME, BUSINESS_EMAIL, BUSINESS_PHONE, BUSINESS_ADDRESS, type PlanId } from "@/lib/constants";

const LandingFooter = ({ plan = "full" }: { plan?: PlanId }) => {
  const checkoutLabel = plan === "website" ? "Get my website — $99/mo" : "Get started - $297/mo";
  return (
    <footer className="bg-white border-t border-gray-200 pt-12 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-10">
          <div className="col-span-2 md:col-span-1">
            <Link to="/" className="inline-flex mb-3">
              <DetoolLogo size="sm" />
            </Link>
            <p className="text-xs text-gray-400 leading-relaxed mb-4">Website design & marketing for every business — missed calls, lead forms, reviews, and follow-up on autopilot.</p>
            <div className="flex items-center gap-3">
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-primary transition-colors" aria-label="Instagram">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-primary transition-colors" aria-label="YouTube">
                <Youtube className="w-5 h-5" />
              </a>
              <a href="https://tiktok.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-primary transition-colors text-xs font-bold" aria-label="TikTok">
                TT
              </a>
            </div>
          </div>

          <div>
            <p className="font-bold text-gray-900 text-sm mb-3">Products</p>
            <div className="space-y-2 text-sm text-gray-500">
              <Link to="/features/booking-website" className="block hover:text-primary transition-colors">Booking Website</Link>
              <Link to="/features/missed-call-text-back" className="block hover:text-primary transition-colors">Missed Call Text Back</Link>
              <Link to="/features/review-funnel" className="block hover:text-primary transition-colors">Review Funnel</Link>
              <Link to="/features/marketing-campaigns" className="block hover:text-primary transition-colors">Campaigns</Link>
            </div>
          </div>

          <div>
            <p className="font-bold text-gray-900 text-sm mb-3">Company</p>
            <div className="space-y-2 text-sm text-gray-500">
              <Link to="/pricing" className="block hover:text-primary transition-colors">Pricing</Link>
              <Link to="/testimonials" className="block hover:text-primary transition-colors">Testimonials</Link>
              <Link to="/our-work" className="block hover:text-primary transition-colors">Our Work</Link>
              <Link to="/about" className="block hover:text-primary transition-colors">About</Link>
              <Link to="/blog" className="block hover:text-primary transition-colors">Blog</Link>
              <Link to="/contact" className="block hover:text-primary transition-colors">Contact</Link>
              <BookCallLink plan={plan} className="block hover:text-primary transition-colors">{checkoutLabel}</BookCallLink>
              <Link to="/privacy" className="block hover:text-primary transition-colors">Privacy</Link>
              <Link to="/terms" className="block hover:text-primary transition-colors">Terms</Link>
            </div>
          </div>

          <div>
            <p className="font-bold text-gray-900 text-sm mb-3">Who it's for</p>
            <div className="space-y-2 text-sm text-gray-500">
              <p>Home services</p>
              <p>Salons & spas</p>
              <p>Restaurants & retail</p>
              <p>Clinics & fitness</p>
              <p>Any local business</p>
            </div>
            <div className="mt-6 space-y-2">
              <a href={`mailto:${BUSINESS_EMAIL}`} className="text-sm text-gray-500 hover:text-primary transition-colors flex items-center gap-1">
                <Mail className="w-3.5 h-3.5" /> {BUSINESS_EMAIL}
              </a>
              {BUSINESS_PHONE && (
                <a href={`tel:${BUSINESS_PHONE.replace(/\D/g, "")}`} className="text-sm text-gray-500 hover:text-primary transition-colors flex items-center gap-1">
                  <Phone className="w-3.5 h-3.5" /> {BUSINESS_PHONE}
                </a>
              )}
              {BUSINESS_ADDRESS && (
                <p className="text-sm text-gray-500 flex items-start gap-1">
                  <MapPin className="w-3.5 h-3.5 flex-shrink-0 mt-0.5" /> {BUSINESS_ADDRESS}
                </p>
              )}
            </div>
            <BookCallLink plan={plan} className="inline-block mt-4 text-sm font-bold text-primary hover:text-primary/80">
              {checkoutLabel} →
            </BookCallLink>
          </div>
        </div>

        <div className="border-t border-gray-200 pt-5 text-center text-sm text-gray-400">
          © {new Date().getFullYear()} {BUSINESS_NAME}. All rights reserved. · Website Design & Marketing For Every Business.
        </div>
      </div>
    </footer>
  );
};

export default LandingFooter;
