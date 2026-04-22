export type Sport = {
  slug: string;
  code: string;
  name: string;
  shortDesc: string;
  longDesc: string;
  courts: string;
  weeklySessions: number;
  headCoach: { name: string; bio: string; rating: number };
  programs: { tier: string; ages: string; price: string; size: string }[];
  facilities: string[];
  img: string;
  accent: "acid" | "blood";
};

export const SPORTS_LIST: Sport[] = [
  {
    slug: "basketball",
    code: "01",
    name: "Basketball",
    shortDesc: "Hardwood. Shot clocks. Real refs.",
    longDesc:
      "Four FIBA-spec courts running concurrent drills, scrimmages, and league fixtures. Hardwood floors with full 24-second shot clocks on every court. Cohorts capped at 12 athletes.",
    courts: "4 FIBA-spec courts",
    weeklySessions: 147,
    headCoach: {
      name: "Coach Aakash Menon",
      bio: "Ex-Karnataka State captain. 14 years coaching at NBA Asia academies in Mumbai and Manila.",
      rating: 4.9,
    },
    programs: [
      { tier: "Junior · U-12 to U-16", ages: "Twice weekly", price: "₹2,840/mo", size: "12 per cohort" },
      { tier: "Adult Recreational", ages: "3× weekly", price: "₹3,400/mo", size: "16 per cohort" },
      { tier: "Pro Pathway · By selection", ages: "5× weekly + S&C", price: "Sponsored", size: "8 per cohort" },
    ],
    facilities: ["Hardwood NBA-spec floor", "24-sec shot clocks", "Glass backboards", "Replay tablets at scorer table"],
    img: "lbs-basketball",
    accent: "acid",
  },
  {
    slug: "futsal",
    code: "02",
    name: "Futsal",
    shortDesc: "Brazilian-style 5-a-side.",
    longDesc:
      "Two indoor pitches with sealed sport surface, regulation futsal goals, and proper non-scuffing balls. League nights run Friday and Saturday from 18:00.",
    courts: "2 indoor pitches",
    weeklySessions: 98,
    headCoach: {
      name: "Coach Diego Marreiros",
      bio: "Played São Paulo state futsal league. Coached at LDU Quito youth academy before moving to Bengaluru in 2019.",
      rating: 4.8,
    },
    programs: [
      { tier: "Junior · U-10 to U-14", ages: "Twice weekly", price: "₹2,400/mo", size: "10 per cohort" },
      { tier: "Open League · 18+", ages: "League play Fri/Sat", price: "₹520/match", size: "5 per side" },
      { tier: "Goalkeeper Specialist", ages: "Once weekly", price: "₹1,800/mo", size: "4 per cohort" },
    ],
    facilities: ["Sealed sport surface", "Regulation futsal goals", "Live score app", "Boot wash + change"],
    img: "lbs-futsal",
    accent: "blood",
  },
  {
    slug: "badminton",
    code: "03",
    name: "Badminton",
    shortDesc: "BWF spec. Sprung floor. Fastest pace in the city.",
    longDesc:
      "Eight BWF-certified courts on sprung wooden flooring with PU overlay. Full set of Yonex shuttle delivery, robot stations on bay 02, and a video review terminal in the lobby.",
    courts: "8 BWF courts",
    weeklySessions: 211,
    headCoach: {
      name: "Coach Smriti Kaul",
      bio: "National doubles bronze 2017. Junior national team coach since 2021.",
      rating: 4.95,
    },
    programs: [
      { tier: "Beginner · 6–10 yrs", ages: "Twice weekly", price: "₹2,840/mo", size: "8 per cohort" },
      { tier: "Performance · U-19", ages: "5× weekly", price: "₹6,200/mo", size: "6 per cohort" },
      { tier: "Adult Drop-in", ages: "Pay per session", price: "₹420/session", size: "Open" },
    ],
    facilities: ["Sprung wooden flooring", "PU surface BWF spec", "Yonex shuttle stock", "Robot bay + video review"],
    img: "lbs-badminton",
    accent: "acid",
  },
  {
    slug: "volleyball",
    code: "04",
    name: "Volleyball",
    shortDesc: "Two international courts. Beach sand court 2026.",
    longDesc:
      "Two FIVB-spec courts with regulation 2.43m net and refined sport floor. Beach-style sand court arriving Q3 2026.",
    courts: "2 international",
    weeklySessions: 62,
    headCoach: {
      name: "Coach Yusuf Bin Kareem",
      bio: "Ex-IRN national side. Now leading the women's team at Bengaluru United.",
      rating: 4.85,
    },
    programs: [
      { tier: "Junior School Squad", ages: "Twice weekly", price: "₹2,200/mo", size: "12 per cohort" },
      { tier: "Adult Recreational", ages: "3× weekly", price: "₹3,200/mo", size: "16 per cohort" },
      { tier: "Inter-Corporate League", ages: "Sundays", price: "Team rate", size: "6 per side" },
    ],
    facilities: ["FIVB regulation net", "Refined sport floor", "Sand court arriving 2026"],
    img: "lbs-volleyball",
    accent: "blood",
  },
  {
    slug: "table-tennis",
    code: "05",
    name: "Table Tennis",
    shortDesc: "ITTF tables. Robots on bay 09.",
    longDesc:
      "Twelve Stiga Premium tables on ITTF-approved sport flooring. Two robot training stations with Newgy Robo-Pong on bay 09. Tournament-grade lighting.",
    courts: "12 tables",
    weeklySessions: 184,
    headCoach: {
      name: "Coach Lin Wei-Ting",
      bio: "Former Chinese Taipei junior champion. Coaches the Karnataka U-21 squad.",
      rating: 4.92,
    },
    programs: [
      { tier: "Junior · U-15", ages: "3× weekly", price: "₹2,400/mo", size: "8 per cohort" },
      { tier: "Robot Lab", ages: "1× weekly bay session", price: "₹1,800/mo", size: "Solo" },
      { tier: "Performance Squad", ages: "5× weekly", price: "₹5,400/mo", size: "6 per cohort" },
    ],
    facilities: ["Stiga Premium tables", "ITTF lighting", "Newgy Robo-Pong stations", "Score-keeping tablets"],
    img: "lbs-tt",
    accent: "acid",
  },
  {
    slug: "boxing",
    code: "06",
    name: "Boxing & Combat",
    shortDesc: "Olympic ring + MMA cage. Twelve heavy bags.",
    longDesc:
      "Padded Olympic ring, regulation MMA cage, and a heavy-bag bay with twelve hanging stations. Pro fight nights run quarterly.",
    courts: "Olympic ring + cage",
    weeklySessions: 74,
    headCoach: {
      name: "Coach Faraan Iqbal",
      bio: "Former Asian Games bronze (welterweight). Promotes the South India Pro Boxing card from this venue.",
      rating: 4.97,
    },
    programs: [
      { tier: "Boxing Fundamentals", ages: "Twice weekly", price: "₹2,800/mo", size: "10 per cohort" },
      { tier: "MMA Open Rolls", ages: "Tue + Thu evenings", price: "₹420/session", size: "Open" },
      { tier: "Fighter Camp", ages: "By trial", price: "₹8,400/mo", size: "6 per cohort" },
    ],
    facilities: ["Olympic ring", "MMA cage", "12-bag heavy bay", "Recovery suite + ice bath"],
    img: "lbs-boxing",
    accent: "acid",
  },
  {
    slug: "squash",
    code: "07",
    name: "Squash",
    shortDesc: "Four glass-back courts. PSA-spec.",
    longDesc:
      "Four PSA-spec glass-back courts with German maple flooring. Sunrise drop-in slots from 06:00 weekdays.",
    courts: "4 PSA courts",
    weeklySessions: 88,
    headCoach: {
      name: "Coach Ananya Banerjee",
      bio: "World ranked top-200 (2018). Now coaching India's U-19 squad at LB.",
      rating: 4.9,
    },
    programs: [
      { tier: "Junior Pathway", ages: "3× weekly", price: "₹3,400/mo", size: "6 per cohort" },
      { tier: "Adult League", ages: "Tue + Thu", price: "₹540/match", size: "Open ladder" },
      { tier: "Sunrise Drop-in", ages: "Daily 06:00", price: "₹320/slot", size: "Solo / pair" },
    ],
    facilities: ["German maple flooring", "Glass-back PSA courts", "Video review booth"],
    img: "lbs-squash",
    accent: "blood",
  },
  {
    slug: "cricket-net",
    code: "08",
    name: "Cricket Nets",
    shortDesc: "Six indoor net bays. Bowling machines.",
    longDesc:
      "Six full-length indoor net bays with synthetic turf and four ProBatter bowling machines. Coaching runs morning and evening blocks.",
    courts: "6 net bays",
    weeklySessions: 106,
    headCoach: {
      name: "Coach Vinod Yadav",
      bio: "Ranji Trophy 41 matches for Karnataka. Coaches Karnataka U-23 batting unit.",
      rating: 4.88,
    },
    programs: [
      { tier: "Junior · U-12 to U-19", ages: "3× weekly", price: "₹3,200/mo", size: "8 per cohort" },
      { tier: "Net Bay Hire", ages: "Self-managed", price: "₹820/hr", size: "Per bay" },
      { tier: "Pro Batting Camp", ages: "Mornings", price: "₹6,400/mo", size: "4 per cohort" },
    ],
    facilities: ["Synthetic indoor turf", "ProBatter bowling machines × 4", "Bowling speed gun", "Slow-mo replay"],
    img: "lbs-cricket",
    accent: "acid",
  },
];
