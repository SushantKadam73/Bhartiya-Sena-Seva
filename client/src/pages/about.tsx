import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Shield, TrendingUp, Users, Heart, ExternalLink } from "lucide-react";
import { Link } from "wouter";
import memorialImage from "@assets/amar javan_1755323045336.png";

export default function About() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="py-16 bg-gradient-to-r from-gray-800 to-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">About Bhartiya Sena Seva</h1>
          <p className="text-xl text-gray-200 max-w-3xl mx-auto">
            Creating awareness about official Armed Forces welfare schemes and fostering a culture of gratitude towards our heroes
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="relative rounded-2xl overflow-hidden shadow-xl">
                <img 
                  src={memorialImage} 
                  alt="Amar Jawan memorial with eternal flame and soldiers paying respects" 
                  className="w-full h-96 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
              </div>
            </div>
            
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-navy mb-6">Our Mission</h2>
              <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
                <p>
                  <strong className="text-navy">Bhartiya Sena Seva</strong> is dedicated to creating awareness about official government schemes 
                  that support our Armed Forces personnel and their families. We believe in transparency, authenticity, 
                  and ensuring that every citizen knows how they can contribute to the welfare of our heroes.
                </p>
                
                <p>
                  Our platform provides comprehensive information about verified donation schemes, from their historical 
                  inception to current impact. We do not collect donations directly - instead, we educate and redirect 
                  users to official government portals for secure contributions.
                </p>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8">
                  <div className="flex items-center">
                    <div className="w-10 h-10 bg-saffron text-white rounded-full flex items-center justify-center mr-4">
                      <Shield className="h-5 w-5" />
                    </div>
                    <span className="font-semibold">Verified Information</span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-10 h-10 bg-navy text-white rounded-full flex items-center justify-center mr-4">
                      <TrendingUp className="h-5 w-5" />
                    </div>
                    <span className="font-semibold">Financial Transparency</span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-10 h-10 bg-forest text-white rounded-full flex items-center justify-center mr-4">
                      <Users className="h-5 w-5" />
                    </div>
                    <span className="font-semibold">Community Awareness</span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center mr-4">
                      <Heart className="h-5 w-5" />
                    </div>
                    <span className="font-semibold">Patriotic Service</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What We Do */}
      <section className="py-16 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-navy mb-4">What We Do</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              We serve as a bridge between citizens and official welfare schemes, making information accessible and actionable
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="text-center">
              <CardContent className="p-6">
                <div className="w-16 h-16 bg-navy text-white rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-bold text-navy mb-2">Verified Information</h3>
                <p className="text-muted-foreground">
                  We provide authentic, verified information about official government schemes, ensuring accuracy and reliability in every detail.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="p-6">
                <div className="w-16 h-16 bg-saffron text-white rounded-full flex items-center justify-center mx-auto mb-4">
                  <TrendingUp className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-bold text-navy mb-2">Impact Tracking</h3>
                <p className="text-muted-foreground">
                  Track the real impact of welfare schemes through comprehensive data, statistics, and beneficiary stories.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="p-6">
                <div className="w-16 h-16 bg-forest text-white rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-bold text-navy mb-2">Community Building</h3>
                <p className="text-muted-foreground">
                  Foster a community of informed citizens who understand and appreciate the sacrifices of our Armed Forces.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Our Commitment */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-navy mb-4">Our Commitment</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              We are committed to maintaining the highest standards of transparency and authenticity
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card>
              <CardContent className="p-6">
                <h3 className="text-xl font-bold text-navy mb-4">Independence & Transparency</h3>
                <p className="text-muted-foreground mb-4">
                  We operate as an independent awareness platform. We do not collect, handle, or process any donations. 
                  All contributions are made directly through official government portals, ensuring complete transparency and security.
                </p>
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-saffron rounded-full"></div>
                    <span>No donation collection or handling</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-saffron rounded-full"></div>
                    <span>Direct redirection to official portals</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-saffron rounded-full"></div>
                    <span>Complete financial transparency</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <h3 className="text-xl font-bold text-navy mb-4">Accuracy & Reliability</h3>
                <p className="text-muted-foreground mb-4">
                  Every piece of information on our platform is verified through official government sources. 
                  We regularly update our content to reflect the latest scheme details, eligibility criteria, and fund utilization data.
                </p>
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-navy rounded-full"></div>
                    <span>Official source verification</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-navy rounded-full"></div>
                    <span>Regular content updates</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-navy rounded-full"></div>
                    <span>Fact-checked information</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-gradient-to-r from-navy to-blue-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Join Our Mission</h2>
          <p className="text-xl text-blue-100 mb-8 max-w-3xl mx-auto">
            Help us spread awareness about welfare schemes and support our Armed Forces families. 
            Together, we can ensure that no hero's family stands alone.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/schemes">
              <Button className="bg-saffron hover:bg-orange-600 text-white px-8 py-4 text-lg">
                <Heart className="mr-2 h-5 w-5" />
                Explore Schemes
              </Button>
            </Link>
            <Button 
              variant="outline" 
              className="border-white text-white hover:bg-white hover:text-navy px-8 py-4 text-lg"
              onClick={() => window.open('mailto:info@bharatiyasenaseva.org', '_blank')}
            >
              <ExternalLink className="mr-2 h-5 w-5" />
              Contact Us
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
