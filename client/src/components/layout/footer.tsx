import { Flag, Mail, Phone, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export default function Footer() {
  const majorSchemes = [
    { name: "National Defence Fund", href: "/schemes" },
    { name: "Bharat Ke Veer", href: "/schemes" },
    { name: "Armed Forces Flag Day Fund", href: "/schemes" },
  ];

  const officialPortals = [
    { name: "ndf.gov.in", url: "https://ndf.gov.in" },
    { name: "bharatkeveer.gov.in", url: "https://bharatkeveer.gov.in" },
    { name: "mod.gov.in", url: "https://mod.gov.in" },
    { name: "mha.gov.in", url: "https://mha.gov.in" },
  ];

  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-saffron to-navy rounded-full flex items-center justify-center">
                <Flag className="text-white h-5 w-5" />
              </div>
              <div>
                <h3 className="text-xl font-bold">Bhartiya Sena Seva</h3>
              </div>
            </div>
            <p className="text-gray-400 mb-4">
              Creating awareness about official Armed Forces welfare schemes and supporting our heroes' families.
            </p>
            <p className="text-sm text-gray-500">
              This is an independent awareness platform. All donations are processed through official government portals.
            </p>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Major Schemes</h4>
            <ul className="space-y-2 text-gray-400">
              {majorSchemes.map((scheme) => (
                <li key={scheme.name}>
                  <Link href={scheme.href}>
                    <Button variant="link" className="text-gray-400 hover:text-white p-0 h-auto">
                      {scheme.name}
                    </Button>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Official Portals</h4>
            <ul className="space-y-2 text-gray-400">
              {officialPortals.map((portal) => (
                <li key={portal.name}>
                  <Button 
                    variant="link" 
                    className="text-gray-400 hover:text-white p-0 h-auto"
                    onClick={() => window.open(portal.url, '_blank')}
                  >
                    {portal.name}
                  </Button>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact</h4>
            <div className="space-y-2 text-gray-400">
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4" />
                <span className="text-sm">info@bharatiyasenaseva.org</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4" />
                <span className="text-sm">+91-XXX-XXX-XXXX</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4" />
                <span className="text-sm">New Delhi, India</span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-800 pt-8 mt-8 text-center text-gray-400">
          <p>&copy; 2025 Bhartiya Sena Seva. All rights reserved. This platform is dedicated to supporting our Armed Forces.</p>
          <p className="mt-2 text-sm">
            Disclaimer: This is an independent awareness platform. All donations are processed through official government portals only.
          </p>
        </div>
      </div>
    </footer>
  );
}
