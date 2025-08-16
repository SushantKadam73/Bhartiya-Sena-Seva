import { type Scheme, type SchemeDetails, type InsertScheme, type InsertSchemeDetails } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getAllSchemes(): Promise<Scheme[]>;
  getSchemeById(id: string): Promise<Scheme | undefined>;
  getSchemeDetails(schemeId: string): Promise<SchemeDetails | undefined>;
  createScheme(scheme: InsertScheme): Promise<Scheme>;
  createSchemeDetails(details: InsertSchemeDetails): Promise<SchemeDetails>;
}

export class MemStorage implements IStorage {
  private schemes: Map<string, Scheme>;
  private schemeDetails: Map<string, SchemeDetails>;

  constructor() {
    this.schemes = new Map();
    this.schemeDetails = new Map();
    this.initializeData();
  }

  private initializeData() {
    // National Defence Fund
    const ndfId = randomUUID();
    const ndf: Scheme = {
      id: ndfId,
      name: "National Defence Fund",
      shortName: "NDF",
      description: "Established to receive voluntary donations for the welfare of Armed Forces personnel and their families",
      longDescription: "The National Defence Fund was established in 1962 with the Prime Minister as its Chairperson. It receives voluntary donations from individuals and organizations for promoting the welfare of the members of the Armed Forces and their dependents, including the welfare of ex-servicemen and their dependents.",
      establishedYear: 1962,
      chairperson: "Prime Minister of India",
      fundBalance: "₹1,448.38 Cr",
      maxDonation: "No limit",
      beneficiaries: 87000,
      contributors: 500000,
      isActive: true,
      officialWebsite: "https://ndf.gov.in",
      features: ["Prime Minister's Scholarship Scheme", "Educational Material Grants", "100% Tax Exemption under 80(G)", "Medical Assistance", "Welfare Schemes"],
      category: "welfare",
      gradientColors: "from-slate-700 to-slate-900",
      iconName: "flag"
    };

    // Bharat Ke Veer
    const bkvId = randomUUID();
    const bkv: Scheme = {
      id: bkvId,
      name: "Bharat Ke Veer",
      shortName: "BKV",
      description: "Direct financial assistance to the families of Central Armed Police Forces and Assam Rifles personnel who make the supreme sacrifice",
      longDescription: "Bharat Ke Veer Fund was launched in 2017 to enable willing donors to contribute to the families of Central Armed Police Forces (CAPFs) and Assam Rifles personnel who sacrifice their lives in the line of duty. The fund ensures that the families of these bravehearts receive direct financial support from grateful citizens.",
      establishedYear: 2017,
      chairperson: "Union Home Minister",
      fundBalance: "₹144+ Cr",
      maxDonation: "₹25 Lakh per Braveheart",
      beneficiaries: 625,
      contributors: 1851331,
      isActive: true,
      officialWebsite: "https://bharatkeveer.gov.in",
      features: ["Direct Family Support", "625+ Bravehearts Supported", "18+ Lakh Contributors", "CAPF & Assam Rifles Families", "Transparent Fund Distribution"],
      category: "memorial",
      gradientColors: "from-orange-500 to-orange-700",
      iconName: "heart"
    };

    // Armed Forces Flag Day Fund
    const affdfId = randomUUID();
    const affdf: Scheme = {
      id: affdfId,
      name: "Armed Forces Flag Day Fund",
      shortName: "AFFDF",
      description: "Annual fundraising initiative to support welfare activities for Armed Forces personnel and veterans",
      longDescription: "Armed Forces Flag Day is observed annually on December 7th since 1949 to honor the martyrs and the men in uniform who valiantly fight on our borders to safeguard the country's honor. The fund supports various welfare schemes for serving personnel, ex-servicemen, and their dependents.",
      establishedYear: 1949,
      chairperson: "Defence Minister",
      fundBalance: "₹200+ Cr",
      maxDonation: "No limit",
      beneficiaries: 38000,
      contributors: 300000,
      isActive: true,
      officialWebsite: "https://www.mod.gov.in",
      features: ["Medical & Penury Grants", "Marriage Assistance", "Educational Concessions", "Welfare of War Widows", "Canteen Stores Department"],
      category: "welfare",
      gradientColors: "from-green-600 to-green-800",
      iconName: "calendar"
    };

    this.schemes.set(ndfId, ndf);
    this.schemes.set(bkvId, bkv);
    this.schemes.set(affdfId, affdf);

    // Scheme Details
    const ndfDetails: SchemeDetails = {
      id: randomUUID(),
      schemeId: ndfId,
      inceptionStory: "The National Defence Fund was established in 1962 during the Chinese aggression, when the nation felt the urgent need to support our Armed Forces. The then Prime Minister Pandit Jawaharlal Nehru became its first Chairperson, setting a tradition that continues today with the Prime Minister leading this noble cause.",
      keyMilestones: [
        { year: 1962, event: "Fund established during Chinese aggression" },
        { year: 1965, event: "Major contributions during Indo-Pak war" },
        { year: 1971, event: "Significant support during Bangladesh Liberation War" },
        { year: 1999, event: "Kargil War memorial and support initiatives" },
        { year: 2019, event: "Digital transformation and online donations" }
      ],
      eligibilityCriteria: [
        "Members of Indian Armed Forces (Army, Navy, Air Force)",
        "Ex-servicemen and their dependents",
        "Dependents of personnel who made supreme sacrifice",
        "Serving personnel requiring medical assistance",
        "Children of Armed Forces personnel for education"
      ],
      applicationProcess: "Applications are processed through respective service headquarters. Personnel can apply through their commanding officers or directly to the NDF secretariat with proper documentation including service records, medical certificates (if applicable), and recommendation letters.",
      fundUtilization: [
        { category: "Prime Minister's Scholarship Scheme", percentage: 35 },
        { category: "Medical Assistance", percentage: 25 },
        { category: "Educational Material", percentage: 20 },
        { category: "Welfare Schemes", percentage: 15 },
        { category: "Administrative Costs", percentage: 5 }
      ],
      impactMetrics: [
        { metric: "Annual Scholarships Awarded", value: "8,150+" },
        { metric: "Medical Cases Supported", value: "15,000+" },
        { metric: "Educational Grants", value: "₹50+ Cr" },
        { metric: "Families Benefited", value: "87,000+" }
      ],
      funFacts: [
        "The fund has supported over 87,000 families since inception",
        "Prime Minister personally reviews major fund allocations",
        "100% tax exemption makes it attractive for corporate donors",
        "Digital payments have increased contributions by 300% since 2019",
        "The fund maintains zero administrative charges for small donations"
      ]
    };

    const bkvDetails: SchemeDetails = {
      id: randomUUID(),
      schemeId: bkvId,
      inceptionStory: "Bharat Ke Veer was launched on April 9, 2017, following the Uri attack when the nation wanted to directly support the families of martyred CRPF personnel. The initiative was born from the collective desire of citizens to contribute meaningfully to the families of those who made the ultimate sacrifice for the nation.",
      keyMilestones: [
        { year: 2017, event: "Launch following Uri attack" },
        { year: 2018, event: "First ₹100 crore collected" },
        { year: 2019, event: "Pulwama attack response - record donations" },
        { year: 2021, event: "Integration with UPI and digital platforms" },
        { year: 2024, event: "Over 18 lakh contributors milestone" }
      ],
      eligibilityCriteria: [
        "Families of CAPF personnel killed in action",
        "Dependents of Assam Rifles personnel martyred",
        "Personnel who died in the line of duty",
        "Families certified by respective force headquarters",
        "Direct family members including spouse, children, and parents"
      ],
      applicationProcess: "The process is automatic for families of martyred personnel. Force headquarters submit details to the Home Ministry, which then activates the donation account. Families receive notifications and funds are directly transferred to their bank accounts without any application required.",
      fundUtilization: [
        { category: "Direct Family Support", percentage: 90 },
        { category: "Emergency Medical Aid", percentage: 5 },
        { category: "Educational Support", percentage: 3 },
        { category: "Administrative Costs", percentage: 2 }
      ],
      impactMetrics: [
        { metric: "Bravehearts Supported", value: "625+" },
        { metric: "Total Contributors", value: "18,51,331" },
        { metric: "Total Contributions", value: "22,83,693" },
        { metric: "Average Donation", value: "₹1,247" }
      ],
      funFacts: [
        "₹25 lakh cap ensures equitable distribution among families",
        "Committee includes eminent citizens and senior officials",
        "QR code scanning increased mobile donations by 250%",
        "International NRIs contribute through special provisions",
        "Fastest growing armed forces welfare fund in India"
      ]
    };

    const affdfDetails: SchemeDetails = {
      id: randomUUID(),
      schemeId: affdfId,
      inceptionStory: "Armed Forces Flag Day was instituted on August 28, 1949, to honor the martyrs and serving personnel of the Indian Armed Forces. The day was chosen to coincide with the end of National Defence Week, and the distinctive Flag Day flag was designed to symbolize the nation's respect for its defenders.",
      keyMilestones: [
        { year: 1949, event: "First Flag Day observed on December 7" },
        { year: 1962, event: "Integration with National Defence Fund" },
        { year: 1971, event: "Special flag day for Bangladesh war heroes" },
        { year: 1999, event: "Kargil special flag day collections" },
        { year: 2020, event: "Digital flag day during COVID-19" }
      ],
      eligibilityCriteria: [
        "All serving Armed Forces personnel",
        "Ex-servicemen and their families",
        "War widows and their dependents",
        "Disabled ex-servicemen",
        "Personnel below poverty line requiring assistance"
      ],
      applicationProcess: "Applications are submitted through respective service welfare organizations including Zilla Sainik Boards, Rajya Sainik Boards, and formation headquarters. The process involves verification of service records and assessment of financial need by welfare committees.",
      fundUtilization: [
        { category: "Medical Treatment", percentage: 30 },
        { category: "Educational Assistance", percentage: 25 },
        { category: "Marriage Grants", percentage: 20 },
        { category: "Penury Relief", percentage: 15 },
        { category: "Infrastructure", percentage: 10 }
      ],
      impactMetrics: [
        { metric: "Annual Beneficiaries", value: "38,000+" },
        { metric: "Medical Cases", value: "12,000+" },
        { metric: "Educational Scholarships", value: "8,500+" },
        { metric: "Marriage Assistance", value: "2,200+" }
      ],
      funFacts: [
        "December 7 chosen as it marks the end of National Defence Week",
        "The Flag Day flag design has remained unchanged since 1949",
        "Corporate partnerships have boosted collections by 400%",
        "War widows receive priority in all welfare schemes",
        "Mobile flag day stalls reach remote areas across India"
      ]
    };

    this.schemeDetails.set(ndfDetails.schemeId, ndfDetails);
    this.schemeDetails.set(bkvDetails.schemeId, bkvDetails);
    this.schemeDetails.set(affdfDetails.schemeId, affdfDetails);
  }

  async getAllSchemes(): Promise<Scheme[]> {
    return Array.from(this.schemes.values()).filter(scheme => scheme.isActive);
  }

  async getSchemeById(id: string): Promise<Scheme | undefined> {
    return this.schemes.get(id);
  }

  async getSchemeDetails(schemeId: string): Promise<SchemeDetails | undefined> {
    return this.schemeDetails.get(schemeId);
  }

  async createScheme(insertScheme: InsertScheme): Promise<Scheme> {
    const id = randomUUID();
    const scheme: Scheme = { ...insertScheme, id };
    this.schemes.set(id, scheme);
    return scheme;
  }

  async createSchemeDetails(insertDetails: InsertSchemeDetails): Promise<SchemeDetails> {
    const id = randomUUID();
    const details: SchemeDetails = { ...insertDetails, id };
    this.schemeDetails.set(insertDetails.schemeId, details);
    return details;
  }
}

export const storage = new MemStorage();
