export interface ApartmentUnit {
  id: string;
  unitNumber: string;
  type: string;
  areaSqFt: number;
  bedrooms: number;
  bathrooms: number;
  balconies: number;
  available: boolean;
  price: string;
  position: [number, number, number];
  size: [number, number, number];
  rooms: { name: string; dimensions: string; area: string }[];
}

export interface FloorData {
  level: number;
  name: string;
  elevationY: number;
  apartments: ApartmentUnit[];
}

export const FLOORS: FloorData[] = Array.from({ length: 12 }, (_, idx) => {
  const level = idx + 1;
  const isPenthouse = level >= 11;
  return {
    level,
    name: `Level ${level}`,
    elevationY: 0.8 + idx * 0.55,
    apartments: [
      {
        id: `L${level}-A`,
        unitNumber: `${level}01`,
        type: isPenthouse ? "4 Bed Sky Penthouse" : "3 Bed Corner",
        areaSqFt: isPenthouse ? 3450 : 2150,
        bedrooms: isPenthouse ? 4 : 3,
        bathrooms: isPenthouse ? 4.5 : 3,
        balconies: 2,
        available: level % 3 !== 0,
        price: isPenthouse ? "$4,250,000" : "$2,180,000",
        position: [-1.1, 0.2, -0.8],
        size: [2.0, 0.35, 1.5],
        rooms: [
          { name: "Grand Living & Dining", dimensions: "28' x 19'", area: "532 sq ft" },
          { name: "Chef's Show Kitchen", dimensions: "16' x 12'", area: "192 sq ft" },
          { name: "Primary Suite + Walk-in", dimensions: "20' x 15'", area: "300 sq ft" },
          { name: "Bedroom 2 (En-suite)", dimensions: "14' x 13'", area: "182 sq ft" },
          { name: "Bedroom 3 / Study", dimensions: "13' x 12'", area: "156 sq ft" },
          { name: "Wraparound Sunset Terrace", dimensions: "34' x 8'", area: "272 sq ft" },
        ],
      },
      {
        id: `L${level}-B`,
        unitNumber: `${level}02`,
        type: "2 Bed Horizon Residence",
        areaSqFt: 1580,
        bedrooms: 2,
        bathrooms: 2.5,
        balconies: 1,
        available: level % 4 !== 0,
        price: "$1,640,000",
        position: [1.1, 0.2, -0.8],
        size: [2.0, 0.35, 1.5],
        rooms: [
          { name: "Open Living & Lounge", dimensions: "24' x 16'", area: "384 sq ft" },
          { name: "Designer Kitchen Island", dimensions: "14' x 11'", area: "154 sq ft" },
          { name: "Primary Suite", dimensions: "18' x 14'", area: "252 sq ft" },
          { name: "Guest Bedroom", dimensions: "14' x 12'", area: "168 sq ft" },
          { name: "Private Sky Balcony", dimensions: "20' x 7'", area: "140 sq ft" },
        ],
      },
      {
        id: `L${level}-C`,
        unitNumber: `${level}03`,
        type: "3 Bed Park View",
        areaSqFt: 2290,
        bedrooms: 3,
        bathrooms: 3.5,
        balconies: 2,
        available: level !== 10,
        price: "$2,390,000",
        position: [-1.1, 0.2, 0.9],
        size: [2.0, 0.35, 1.5],
        rooms: [
          { name: "Corner Living Salon", dimensions: "27' x 18'", area: "486 sq ft" },
          { name: "Gourmet Kitchen", dimensions: "15' x 12'", area: "180 sq ft" },
          { name: "Primary Sanctuary", dimensions: "19' x 15'", area: "285 sq ft" },
          { name: "Bedroom 2", dimensions: "14' x 12'", area: "168 sq ft" },
          { name: "Bedroom 3", dimensions: "13' x 12'", area: "156 sq ft" },
          { name: "Dual Landscaped Loggias", dimensions: "28' x 7'", area: "196 sq ft" },
        ],
      },
      {
        id: `L${level}-D`,
        unitNumber: `${level}04`,
        type: "1 Bed + Den Atelier",
        areaSqFt: 1120,
        bedrooms: 1,
        bathrooms: 1.5,
        balconies: 1,
        available: true,
        price: "$1,190,000",
        position: [1.1, 0.2, 0.9],
        size: [2.0, 0.35, 1.5],
        rooms: [
          { name: "Living & Dining Room", dimensions: "21' x 15'", area: "315 sq ft" },
          { name: "Modern Galley Kitchen", dimensions: "13' x 9'", area: "117 sq ft" },
          { name: "Master Bedroom", dimensions: "16' x 13'", area: "208 sq ft" },
          { name: "Private Glass Study / Den", dimensions: "11' x 10'", area: "110 sq ft" },
          { name: "Garden View Balcony", dimensions: "16' x 6'", area: "96 sq ft" },
        ],
      },
    ],
  };
});