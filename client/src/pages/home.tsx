import Hero from "@/components/sections/hero";
import Statistics from "@/components/sections/statistics";
import FeaturedSchemes from "@/components/sections/featured-schemes";
import { Button } from "@/components/ui/button";
import { Heart, Info } from "lucide-react";
import { Link } from "wouter";
import familyImage from "@assets/solider family_1755323045337.png";

export default function Home() {
  return (
    <div className="bg-background">
      <Hero />
      <Statistics />
      <FeaturedSchemes />
      
      {/* Call to Action Section */}
      <section className="py-16 bg-gradient-to-r from-gray-800 to-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Honor Their Service, Support Their Families</h2>
              <p className="text-xl mb-8 text-gray-200 leading-relaxed">
                Our Armed Forces protect our nation's sovereignty and freedom. Now it's our turn to protect and 
                support their families. Learn about verified schemes and make a meaningful contribution to their welfare.
              </p>
              
              <div className="space-y-4 mb-8">
                <div className="flex items-center">
                  <div className="w-2 h-2 bg-saffron rounded-full mr-3"></div>
                  <span className="text-lg">Explore official government schemes in detail</span>
                </div>
                <div className="flex items-center">
                  <div className="w-2 h-2 bg-saffron rounded-full mr-3"></div>
                  <span className="text-lg">Understand historical context and impact</span>
                </div>
                <div className="flex items-center">
                  <div className="w-2 h-2 bg-saffron rounded-full mr-3"></div>
                  <span className="text-lg">Contribute through verified official portals</span>
                </div>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/schemes">
                  <Button className="bg-saffron hover:bg-orange-600 text-white px-8 py-4 text-lg">
                    <Info className="mr-2 h-5 w-5" />
                    Explore All Schemes
                  </Button>
                </Link>
                <Link href="/about">
                  <Button variant="outline" className="border-white text-white hover:bg-white hover:text-gray-900 px-8 py-4 text-lg">
                    <Heart className="mr-2 h-5 w-5" />
                    Learn More
                  </Button>
                </Link>
              </div>
            </div>
            
            <div>
              <div className="relative rounded-2xl overflow-hidden shadow-xl">
                <img 
                  src={familyImage} 
                  alt="Indian soldier with his family showing the personal side of military service" 
                  className="w-full h-96 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
