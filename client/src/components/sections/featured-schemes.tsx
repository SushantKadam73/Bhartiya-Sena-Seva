import { useQuery } from "@tanstack/react-query";
import { type Scheme } from "@shared/schema";
import SchemeCard from "@/components/ui/scheme-card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { List } from "lucide-react";
import { Link } from "wouter";

export default function FeaturedSchemes() {
  const { data: schemes, isLoading } = useQuery<Scheme[]>({
    queryKey: ["/api/schemes"],
  });

  return (
    <section className="py-16 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-navy mb-4">Major Welfare Schemes</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Comprehensive overview of official government schemes supporting our Armed Forces
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
          {isLoading ? (
            Array.from({ length: 3 }).map((_, i) => (
              <Skeleton key={i} className="h-96 w-full" />
            ))
          ) : (
            schemes?.slice(0, 3).map((scheme) => (
              <SchemeCard key={scheme.id} scheme={scheme} />
            ))
          )}
        </div>

        <div className="text-center mt-12">
          <Link href="/schemes">
            <Button className="bg-navy text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-blue-800">
              <List className="mr-2 h-5 w-5" />
              View All Schemes
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
