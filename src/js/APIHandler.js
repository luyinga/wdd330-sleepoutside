import propertyPhoto1 from "../images/property-1.jpg";
import propertyPhoto2 from "../images/property-2.jpg";
import propertyPhoto3 from "../images/property-3.jpg";
import propertyPhoto4 from "../images/property-4.jpg";
import propertyPhoto5 from "../images/property-5.jpg";
import propertyPhoto6 from "../images/property-6.jpg";
import propertyPhoto7 from "../images/property-7.jpg";
import propertyPhoto8 from "../images/property-8.jpg";

const properties = [
  {
    id: "home-001",
    title: "Sunny Craftsman Home",
    location: "Cape Town, WC",
    propertyType: "House",
    bedrooms: 3,
    bathrooms: 2,
    area: 2140,
    price: 685000,
    image: propertyPhoto1,
  },
  {
    id: "home-002",
    title: "Spacious Family House",
    location: "wellington, WC",
    propertyType: "House",
    bedrooms: 4,
    bathrooms: 3,
    area: 2860,
    price: 735000,
    image: propertyPhoto2,
  },
  {
    id: "home-003",
    title: "Modern Hillside Residence",
    location: "Mossel bay, WC",
    propertyType: "House",
    bedrooms: 3,
    bathrooms: 3,
    area: 2480,
    price: 1249000,
    image: propertyPhoto3,
  },
  {
    id: "home-004",
    title: "Contemporary City Home",
    location: "Kimberley, NC",
    propertyType: "House",
    bedrooms: 4,
    bathrooms: 3,
    area: 3120,
    price: 925000,
    image: propertyPhoto4,
  },
  {
    id: "home-005",
    title: "Stone Garden Retreat",
    location: "Pretoria, NC",
    propertyType: "House",
    bedrooms: 4,
    bathrooms: 3,
    area: 2675,
    price: 612000,
    image: propertyPhoto5,
  },
  {
    id: "home-006",
    title: "Bright Downtown Apartment",
    location: "Springbok, NC",
    propertyType: "Apartment",
    bedrooms: 2,
    bathrooms: 2,
    area: 1250,
    price: 575000,
    image: propertyPhoto6,
  },
  {
    id: "home-007",
    title: "Classic Suburban Home",
    location: "East London, EC",
    propertyType: "House",
    bedrooms: 3,
    bathrooms: 2,
    area: 1980,
    price: 498000,
    image: propertyPhoto7,
  },
  {
    id: "home-008",
    title: "Open-Plan Modern Apartment",
    location: "Stellenbosch, WC",
    propertyType: "Apartment",
    bedrooms: 2,
    bathrooms: 2,
    area: 1410,
    price: 640000,
    image: propertyPhoto8,
  },
];

export async function getProperties() {
  return properties;
}
