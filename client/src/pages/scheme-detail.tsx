import { useQuery } from "@tanstack/react-query";
import { useRoute } from "wouter";
import { type Scheme, type SchemeDetails } from "@shared/schema";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import { AlertCircle, ExternalLink, Calendar, Users, DollarSign, Heart, ArrowLeft } from "lucide-react";
import { Link } from "wouter";

export default function SchemeDetail() {
  const [, params] = useRoute("/schemes/:id");
  const schemeId = params?.id;

  const { data: scheme, isLoading: schemeLoading } = useQuery<Scheme>({
    queryKey: ["/api/schemes", schemeId],
  });

  const { data: details, isLoading: detailsLoading } = useQuery<SchemeDetails>({
    queryKey: ["/api/schemes", schemeId, "details"],
  });

  const isLoading = schemeLoading || detailsLoading;

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Skeleton className="h-8 w-32 mb-8" />
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              <Skeleton className="h-64 w-full" />
              <Skeleton className="h-48 w-full" />
            </div>
            <div className="space-y-6">
              <Skeleton className="h-96 w-full" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!scheme || !details) {
    return (
      <div className="min-h-screen bg-background py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card className="max-w-md mx-auto">
            <CardContent className="pt-6">
              <div className="flex items-center gap-2 mb-4">
                <AlertCircle className="h-8 w-8 text-red-500" />
                <h1 className="text-2xl font-bold text-gray-900">Scheme Not Found</h1>
              </div>
              <p className="text-gray-600 mb-4">
                The requested welfare scheme could not be found or may have been removed.
              </p>
              <Link href="/schemes">
                <Button className="w-full">
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Back to Schemes
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <div className="mb-8">
          <Link href="/schemes">
            <Button variant="ghost" className="text-navy hover:text-navy/80">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to All Schemes
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Header */}
            <div className={`bg-gradient-to-r ${scheme.gradientColors} rounded-2xl p-8 text-white`}>
              <div className="flex items-center justify-between mb-4">
                <h1 className="text-3xl md:text-4xl font-bold">{scheme.name}</h1>
                <Badge variant="secondary" className="bg-white/20 text-white">
                  {scheme.category.charAt(0).toUpperCase() + scheme.category.slice(1)}
                </Badge>
              </div>
              <p className="text-xl text-white/90 mb-4">{scheme.description}</p>
              <div className="flex items-center gap-6 text-white/80">
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4" />
                  <span>Est. {scheme.establishedYear}</span>
                </div>
                {scheme.chairperson && (
                  <div className="flex items-center gap-2">
                    <Users className="h-4 w-4" />
                    <span>{scheme.chairperson}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Inception Story */}
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl text-navy">Inception Story</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-lg leading-relaxed text-muted-foreground">
                  {details.inceptionStory}
                </p>
              </CardContent>
            </Card>

            {/* Key Milestones */}
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl text-navy">Key Milestones</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {details.keyMilestones.map((milestone, index) => (
                    <div key={index} className="flex items-start gap-4">
                      <div className="flex-shrink-0 w-16 h-16 bg-navy text-white rounded-full flex items-center justify-center font-bold">
                        {milestone.year}
                      </div>
                      <div className="flex-1 pt-2">
                        <p className="text-muted-foreground">{milestone.event}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Fund Utilization */}
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl text-navy">Fund Utilization</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {details.fundUtilization.map((item, index) => (
                    <div key={index}>
                      <div className="flex justify-between mb-2">
                        <span className="font-medium">{item.category}</span>
                        <span className="font-bold">{item.percentage}%</span>
                      </div>
                      <Progress value={item.percentage} className="h-2" />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Fun Facts */}
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl text-navy">Did You Know?</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {details.funFacts.map((fact, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-saffron rounded-full mt-2 flex-shrink-0"></div>
                      <p className="text-muted-foreground">{fact}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Stats */}
            <Card>
              <CardHeader>
                <CardTitle className="text-xl text-navy">Quick Statistics</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {scheme.fundBalance && (
                  <div>
                    <div className="text-2xl font-bold text-navy mb-1">{scheme.fundBalance}</div>
                    <div className="text-sm text-muted-foreground">Current Fund Balance</div>
                  </div>
                )}
                
                <Separator />
                
                {scheme.beneficiaries && (
                  <div>
                    <div className="text-2xl font-bold text-navy mb-1">{scheme.beneficiaries.toLocaleString()}+</div>
                    <div className="text-sm text-muted-foreground">Total Beneficiaries</div>
                  </div>
                )}
                
                {scheme.contributors && (
                  <div>
                    <div className="text-2xl font-bold text-navy mb-1">{scheme.contributors.toLocaleString()}+</div>
                    <div className="text-sm text-muted-foreground">Contributors</div>
                  </div>
                )}
                
                {scheme.maxDonation && (
                  <div>
                    <div className="text-lg font-bold text-navy mb-1">{scheme.maxDonation}</div>
                    <div className="text-sm text-muted-foreground">Maximum Donation</div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Impact Metrics */}
            <Card>
              <CardHeader>
                <CardTitle className="text-xl text-navy">Impact Metrics</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {details.impactMetrics.map((metric, index) => (
                  <div key={index}>
                    <div className="text-lg font-bold text-navy">{metric.value}</div>
                    <div className="text-sm text-muted-foreground">{metric.metric}</div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Features */}
            <Card>
              <CardHeader>
                <CardTitle className="text-xl text-navy">Key Features</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {scheme.features.map((feature, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <Heart className="h-4 w-4 text-saffron flex-shrink-0" />
                      <span className="text-sm">{feature}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Eligibility */}
            <Card>
              <CardHeader>
                <CardTitle className="text-xl text-navy">Eligibility</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {details.eligibilityCriteria.map((criteria, index) => (
                    <div key={index} className="flex items-start gap-2">
                      <div className="w-2 h-2 bg-navy rounded-full mt-2 flex-shrink-0"></div>
                      <span className="text-sm text-muted-foreground">{criteria}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Donation Button */}
            <Card className="bg-gradient-to-r from-saffron to-orange-600 text-white">
              <CardContent className="p-6 text-center">
                <h3 className="text-xl font-bold mb-4">Support This Cause</h3>
                <p className="mb-4 text-white/90">
                  Contribute through the official government portal
                </p>
                <Button 
                  variant="secondary" 
                  className="w-full bg-white text-saffron hover:bg-gray-100"
                  onClick={() => window.open(scheme.officialWebsite, '_blank')}
                >
                  <ExternalLink className="mr-2 h-4 w-4" />
                  Donate on Official Portal
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
