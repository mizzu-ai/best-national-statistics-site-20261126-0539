// BPS — Statistics Indonesia figures & dataset structures
export const data = {
  brand: "Arunika",
  subtitle: "Indonesia in Numbers — Official National Statistics",
  publisher: "BPS — Statistics Indonesia (Badan Pusat Statistik)",
  kpis2024: [
    { label: "Population", value: "281.6 million", change: "+1.13% YoY", source: "BPS 2024" },
    { label: "Nominal GDP", value: "Rp 22,139 trillion", change: "US$ 1.37 trillion", source: "BPS 2024" },
    { label: "GDP per Capita", value: "US$ 4,960", change: "Rp 78.5 million / year", source: "BPS 2024" },
    { label: "GDP Growth", value: "5.03%", change: "Constant 2010 prices", source: "BPS Q4 2024" },
    { label: "CPI Inflation", value: "1.57%", change: "Annual headline", source: "BPS Dec 2024" },
    { label: "Unemployment", value: "4.76%", change: "Aug 2024 survey", source: "BPS Sakernas 2024" },
    { label: "Poverty Rate", value: "8.57%", change: "Sep 2024 survey", source: "BPS 2024" },
    { label: "Life Expectancy", value: "74.1 years", change: "National average", source: "BPS Health Stats 2024" },
    { label: "Human Development Index", value: "75.02", change: "High human development", source: "BPS IPU 2024" }
  ],
  gdpGrowthYears: [
    { year: 2020, growth: -2.07, nominalRp: 15434 },
    { year: 2021, growth: 3.70, nominalRp: 16970 },
    { year: 2022, growth: 5.31, nominalRp: 19584 },
    { year: 2023, growth: 5.05, nominalRp: 20892 },
    { year: 2024, growth: 5.03, nominalRp: 22139 }
  ],
  inflationYears: [
    { year: 2020, headline: 1.68, food: 3.39, core: 1.60 },
    { year: 2021, headline: 1.87, food: 2.25, core: 1.56 },
    { year: 2022, headline: 5.51, food: 5.61, core: 3.36 },
    { year: 2023, headline: 2.61, food: 6.73, core: 1.80 },
    { year: 2024, headline: 1.57, food: 2.26, core: 1.54 }
  ],
  populationYears: [
    { year: 2020, population: 270.20 },
    { year: 2021, population: 272.68 },
    { year: 2022, population: 275.77 },
    { year: 2023, population: 278.69 },
    { year: 2024, population: 281.60 }
  ],
  ageStructure: [
    { group: "0–14 years", share: "23.5%", total: "66.2 million" },
    { group: "15–64 years", share: "69.3%", total: "195.1 million" },
    { group: "65+ years", share: "7.2%", total: "20.3 million" }
  ],
  largestProvinces: [
    { name: "West Java", pop: "50.3M", share: "17.9%" },
    { name: "East Java", pop: "41.6M", share: "14.8%" },
    { name: "Central Java", pop: "38.5M", share: "13.7%" },
    { name: "North Sumatra", pop: "15.6M", share: "5.5%" },
    { name: "Banten", pop: "12.3M", share: "4.4%" }
  ],
  gdpSectors2024: [
    { sector: "Processing Industry", share: 18.67, growth: 4.39 },
    { sector: "Wholesale & Retail Trade", share: 13.14, growth: 4.75 },
    { sector: "Agriculture, Forestry & Fishery", share: 13.01, growth: 1.12 },
    { sector: "Mining & Quarrying", share: 10.42, growth: 5.38 },
    { sector: "Construction", share: 9.94, growth: 7.21 },
    { sector: "Transportation & Storage", share: 6.02, growth: 8.27 },
    { sector: "Information & Communication", share: 4.38, growth: 7.02 },
    { sector: "Financial Services", share: 4.12, growth: 4.88 },
    { sector: "Others", share: 20.30, growth: 5.80 }
  ],
  trade2024: {
    exports: "US$ 268.3 billion",
    imports: "US$ 237.4 billion",
    surplus: "US$ 30.9 billion",
    source: "BPS Trade Statistics 2024"
  },
  labourHistory: [
    { year: 2020, unemployment: 7.07, labourForce: 138.22, informalShare: 60.4 },
    { year: 2021, unemployment: 6.49, labourForce: 140.15, informalShare: 59.9 },
    { year: 2022, unemployment: 5.86, labourForce: 143.59, informalShare: 60.1 },
    { year: 2023, unemployment: 5.32, labourForce: 147.71, informalShare: 59.1 },
    { year: 2024, unemployment: 4.76, labourForce: 152.11, informalShare: 59.1 }
  ],
  wages2024: {
    averageMonthly: "Rp 3.04 million",
    formalMonthly: "Rp 4.25 million",
    informalMonthly: "Rp 1.95 million",
    source: "BPS Sakernas 2024"
  },
  pricesRegional2024: {
    highest: { province: "Southwest Papua", rate: "3.21%" },
    lowest: { province: "Jambi", rate: "0.98%" },
    national: "1.57%",
    targetBand: "1.5% – 3.5% (Bank Indonesia)",
    source: "BPS & Bank Indonesia 2024"
  },
  provinces: [
    { name: "Aceh", island: "Sumatra", pop: "5.54M", area: "57,956 km²", density: "96 /km²", grdp: "Rp 47.2M" },
    { name: "North Sumatra", island: "Sumatra", pop: "15.59M", area: "72,981 km²", density: "214 /km²", grdp: "Rp 68.4M" },
    { name: "West Sumatra", island: "Sumatra", pop: "5.72M", area: "42,012 km²", density: "136 /km²", grdp: "Rp 54.1M" },
    { name: "Riau", island: "Sumatra", pop: "6.71M", area: "87,023 km²", density: "77 /km²", grdp: "Rp 118.9M" },
    { name: "Jambi", island: "Sumatra", pop: "3.67M", area: "50,058 km²", density: "73 /km²", grdp: "Rp 61.3M" },
    { name: "South Sumatra", island: "Sumatra", pop: "8.75M", area: "91,592 km²", density: "96 /km²", grdp: "Rp 63.8M" },
    { name: "Bengkulu", island: "Sumatra", pop: "2.09M", area: "19,919 km²", density: "105 /km²", grdp: "Rp 42.5M" },
    { name: "Lampung", island: "Sumatra", pop: "9.38M", area: "34,623 km²", density: "271 /km²", grdp: "Rp 45.3M" },
    { name: "Bangka Belitung", island: "Sumatra", pop: "1.52M", area: "16,424 km²", density: "93 /km²", grdp: "Rp 59.8M" },
    { name: "Riau Islands", island: "Sumatra", pop: "2.14M", area: "8,201 km²", density: "261 /km²", grdp: "Rp 91.2M" },
    { name: "Jakarta", island: "Java", pop: "10.68M", area: "664 km²", density: "16,084 /km²", grdp: "Rp 298.5M" },
    { name: "West Java", island: "Java", pop: "50.30M", area: "35,377 km²", density: "1,422 /km²", grdp: "Rp 48.9M" },
    { name: "Central Java", island: "Java", pop: "38.54M", area: "32,800 km²", density: "1,175 /km²", grdp: "Rp 45.1M" },
    { name: "Yogyakarta", island: "Java", pop: "4.07M", area: "3,133 km²", density: "1,299 /km²", grdp: "Rp 46.8M" },
    { name: "East Java", island: "Java", pop: "41.64M", area: "47,803 km²", density: "871 /km²", grdp: "Rp 58.2M" },
    { name: "Banten", island: "Java", pop: "12.33M", area: "9,662 km²", density: "1,276 /km²", grdp: "Rp 54.7M" },
    { name: "Bali", island: "Nusa Tenggara", pop: "4.36M", area: "5,780 km²", density: "754 /km²", grdp: "Rp 56.4M" },
    { name: "West Nusa Tenggara", island: "Nusa Tenggara", pop: "5.60M", area: "18,572 km²", density: "302 /km²", grdp: "Rp 32.1M" },
    { name: "East Nusa Tenggara", island: "Nusa Tenggara", pop: "5.57M", area: "48,718 km²", density: "114 /km²", grdp: "Rp 24.5M" },
    { name: "West Kalimantan", island: "Kalimantan", pop: "5.62M", area: "147,307 km²", density: "38 /km²", grdp: "Rp 49.3M" },
    { name: "Central Kalimantan", island: "Kalimantan", pop: "2.79M", area: "153,564 km²", density: "18 /km²", grdp: "Rp 65.2M" },
    { name: "South Kalimantan", island: "Kalimantan", pop: "4.17M", area: "38,744 km²", density: "108 /km²", grdp: "Rp 71.4M" },
    { name: "East Kalimantan", island: "Kalimantan", pop: "4.02M", area: "126,981 km²", density: "32 /km²", grdp: "Rp 152.8M" },
    { name: "North Kalimantan", island: "Kalimantan", pop: "756K", area: "75,467 km²", density: "10 /km²", grdp: "Rp 88.6M" },
    { name: "North Sulawesi", island: "Sulawesi", pop: "2.66M", area: "13,851 km²", density: "192 /km²", grdp: "Rp 55.4M" },
    { name: "Central Sulawesi", island: "Sulawesi", pop: "3.13M", area: "61,841 km²", density: "51 /km²", grdp: "Rp 79.1M" },
    { name: "South Sulawesi", island: "Sulawesi", pop: "9.31M", area: "46,717 km²", density: "199 /km²", grdp: "Rp 63.2M" },
    { name: "Southeast Sulawesi", island: "Sulawesi", pop: "2.75M", area: "38,067 km²", density: "72 /km²", grdp: "Rp 62.4M" },
    { name: "Gorontalo", island: "Sulawesi", pop: "1.21M", area: "11,257 km²", density: "107 /km²", grdp: "Rp 39.8M" },
    { name: "West Sulawesi", island: "Sulawesi", pop: "1.47M", area: "16,787 km²", density: "88 /km²", grdp: "Rp 35.1M" },
    { name: "Maluku", island: "Maluku & Papua", pop: "1.92M", area: "46,914 km²", density: "41 /km²", grdp: "Rp 34.2M" },
    { name: "North Maluku", island: "Maluku & Papua", pop: "1.34M", area: "31,982 km²", density: "42 /km²", grdp: "Rp 74.9M" },
    { name: "Papua", island: "Maluku & Papua", pop: "1.05M", area: "81,049 km²", density: "13 /km²", grdp: "Rp 68.3M" },
    { name: "West Papua", island: "Maluku & Papua", pop: "560K", area: "64,134 km²", density: "9 /km²", grdp: "Rp 75.1M" },
    { name: "South Papua", island: "Maluku & Papua", pop: "534K", area: "117,849 km²", density: "5 /km²", grdp: "Rp 30.2M" },
    { name: "Central Papua", island: "Maluku & Papua", pop: "1.43M", area: "61,073 km²", density: "23 /km²", grdp: "Rp 32.8M" },
    { name: "Highland Papua", island: "Maluku & Papua", pop: "1.45M", area: "51,213 km²", density: "28 /km²", grdp: "Rp 21.4M" },
    { name: "Southwest Papua", island: "Maluku & Papua", pop: "614K", area: "39,167 km²", density: "16 /km²", grdp: "Rp 51.6M" }
  ],
  datasetsList: [
    { name: "National Accounts (GRDP / GDP Growth)", frequency: "Quarterly", publisher: "BPS", latest: "Q4 2024" },
    { name: "Population & Demographic Projections", frequency: "Annual / Census", publisher: "BPS", latest: "2024" },
    { name: "Labor Force Survey (Sakernas)", frequency: "Semi-Annual", publisher: "BPS", latest: "August 2024" },
    { name: "Consumer Price Index (CPI & Inflation)", frequency: "Monthly", publisher: "BPS", latest: "December 2024" },
    { name: "Poverty and Inequality Statistics", frequency: "Semi-Annual", publisher: "BPS", latest: "September 2024" },
    { name: "Foreign Trade Statistics (Export/Import)", frequency: "Monthly", publisher: "BPS", latest: "2024" }
  ]
};
