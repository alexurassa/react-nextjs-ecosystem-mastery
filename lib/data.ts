export type SalesByCountry = {
  countryName: string;
  flagImageUrl: string;
  saleData: string;
};

export const salesByCountryData: SalesByCountry[] = [
  {
    countryName: "Tanzania",
    flagImageUrl: "/Flag_of_Tanzania.svg",
    saleData: "4.4k",
  },
  {
    countryName: "Kenya",
    flagImageUrl: "/Flag_of_Kenya.png",
    saleData: "3.6k",
  },
  {
    countryName: "Switzerland",
    flagImageUrl: "/Flag_of_Tanzania.svg",
    saleData: "4.4k",
  },
  {
    countryName: "Uganda",
    flagImageUrl: "/Flag_of_Kenya.png",
    saleData: "3.6k",
  },
  {
    countryName: "Sweden",
    flagImageUrl: "/Flag_of_Tanzania.svg",
    saleData: "4.4k",
  },
  {
    countryName: "Ethiopia",
    flagImageUrl: "/Flag_of_Kenya.png",
    saleData: "3.6k",
  },
];

export type PerformanceOverview = {
  date: string;
  totalRevenue: number;
  totalTxs: number;
};

export const performanceOverviewData = [
  {
    date: "January 2024",
    totalRevenue: 3400,
    totalTxs: 235,
  },
  {
    date: "March 2024",
    totalRevenue: 2600,
    totalTxs: 180,
  },
  {
    date: "May 2024",
    totalRevenue: 900,
    totalTxs: 30,
  },
  {
    date: "July 2024",
    totalRevenue: 4200,
    totalTxs: 270,
  },
  {
    date: "September 2024",
    totalRevenue: 1500,
    totalTxs: 150,
  },
  {
    date: "November 2024",
    totalRevenue: 2000,
    totalTxs: 120,
  },
];

export interface TopProductStat {
  sku: string;
  name: string;
  costPerItem: number;
  totalSold: number;
  productImage: string;
}

export const topProductsData: TopProductStat[] = [
  {
    sku: "SP00910SK",
    name: "Vitamin Boost",
    productImage: "/globe.svg",
    costPerItem: 8,
    totalSold: 2300,
  },
  {
    sku: "SP00911SK",
    name: "Organic Protein Bar",
    productImage: "/globe.svg",
    costPerItem: 3,
    totalSold: 2300,
  },
  {
    sku: "SP00912SK",
    name: "Pain Relief Cream",
    productImage: "/globe.svg",
    costPerItem: 8,
    totalSold: 2300,
  },
];

export interface TeamMember {
  name: string;
  position: string;
  image: string;
}

export const teamMembers: TeamMember[] = [
  { name: "John Smith", position: "Manager", image: "/member.png" },
  {
    name: "Anastasya Primo",
    position: "Digital Marketing",
    image: "/member.png",
  },
  { name: "Colt Mange", position: "Digital Marketing", image: "/member.png" },
];
