import { IndianRupee, GraduationCap, Users, Shield } from "lucide-react";

export default function Statistics() {
  const stats = [
    {
      icon: IndianRupee,
      value: "₹1,448+ Cr",
      label: "National Defence Fund Corpus",
      color: "bg-navy"
    },
    {
      icon: GraduationCap,
      value: "8,150+",
      label: "Annual Scholarships",
      color: "bg-saffron"
    },
    {
      icon: Users,
      value: "87+ Lakh",
      label: "Total Beneficiaries",
      color: "bg-forest"
    },
    {
      icon: Shield,
      value: "8",
      label: "Armed Forces Covered",
      color: "bg-blue-600"
    }
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-navy mb-4">Supporting Our Heroes</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Official government schemes providing welfare, scholarships, and support to Armed Forces personnel and their families
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="bg-gradient-to-br from-slate-50 to-slate-100 p-6 rounded-xl border border-slate-200">
              <div className="text-center">
                <div className={`w-16 h-16 ${stat.color} text-white rounded-full flex items-center justify-center mx-auto mb-4`}>
                  <stat.icon className="h-8 w-8" />
                </div>
                <div className="text-3xl font-bold text-navy mb-2">{stat.value}</div>
                <div className="text-muted-foreground">{stat.label}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
