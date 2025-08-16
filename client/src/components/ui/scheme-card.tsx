import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { type Scheme } from "@shared/schema";
import { ExternalLink, Info, Calendar, Users } from "lucide-react";
import { Link } from "wouter";

interface SchemeCardProps {
  scheme: Scheme;
}

export default function SchemeCard({ scheme }: SchemeCardProps) {
  return (
    <Card className="overflow-hidden hover:shadow-xl transition-shadow">
      <div className={`bg-gradient-to-r ${scheme.gradientColors} p-6 text-white`}>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-2xl font-bold">{scheme.name}</h3>
          <Badge variant="secondary" className="bg-white/20 text-white">
            {scheme.category.charAt(0).toUpperCase() + scheme.category.slice(1)}
          </Badge>
        </div>
        <div className="flex items-center gap-6 text-white/80 text-sm">
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4" />
            <span>Est. {scheme.establishedYear}</span>
          </div>
          {scheme.chairperson && (
            <div className="flex items-center gap-2">
              <Users className="h-4 w-4" />
              <span className="truncate">{scheme.chairperson}</span>
            </div>
          )}
        </div>
      </div>
      
      <CardContent className="p-6">
        <p className="text-muted-foreground mb-6 text-sm leading-relaxed">
          {scheme.description}
        </p>
        
        <div className="mb-6">
          <div className="text-3xl font-bold text-navy mb-2">
            {scheme.fundBalance || scheme.maxDonation || `${scheme.beneficiaries?.toLocaleString()}+`}
          </div>
          <div className="text-muted-foreground text-sm">
            {scheme.fundBalance ? "Current Fund Balance" : 
             scheme.maxDonation ? "Maximum Donation" : "Beneficiaries"}
          </div>
        </div>
        
        <div className="space-y-2 mb-6">
          {scheme.features.slice(0, 3).map((feature, index) => (
            <div key={index} className="flex items-center text-sm">
              <div className="w-2 h-2 bg-saffron rounded-full mr-3 flex-shrink-0"></div>
              <span className="text-muted-foreground truncate">{feature}</span>
            </div>
          ))}
        </div>

        <div className="space-y-3">
          <Link href={`/schemes/${scheme.id}`}>
            <Button className="w-full bg-navy text-white hover:bg-blue-800">
              <Info className="mr-2 h-4 w-4" />
              View Details
            </Button>
          </Link>
          <Button 
            variant="outline" 
            className="w-full border-saffron text-saffron hover:bg-saffron hover:text-white"
            onClick={() => window.open(scheme.officialWebsite, '_blank')}
          >
            <ExternalLink className="mr-2 h-4 w-4" />
            Donate on Official Portal
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
