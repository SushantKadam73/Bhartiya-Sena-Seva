import { Button } from "@/components/ui/button";
import { Info, Heart } from "lucide-react";
import { Link } from "wouter";

export default function Hero() {
  return (
    <section className="relative bg-gradient-to-r from-gray-800 to-gray-900 text-white hero-bg min-h-screen flex items-center">
      <div className="absolute inset-0 bg-black/50"></div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
        <div className="text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
            सेवा, समर्पण, शौर्य
            <span className="block text-3xl md:text-5xl mt-2 text-saffron">Service, Dedication, Valor</span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-4xl mx-auto leading-relaxed">
            Discover official donation schemes supporting our brave Armed Forces personnel and their families. 
            Learn about verified government funds and contribute to the welfare of our heroes.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/schemes">
              <Button className="bg-saffron hover:bg-orange-600 text-white px-8 py-4 rounded-lg font-semibold text-lg">
                <Info className="mr-2 h-5 w-5" />
                Explore Schemes
              </Button>
            </Link>
            <Link href="/about">
              <Button variant="outline" className="border-white text-white hover:bg-white hover:text-gray-900 px-8 py-4 rounded-lg font-semibold text-lg">
                <Heart className="mr-2 h-5 w-5" />
                Learn How to Help
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
