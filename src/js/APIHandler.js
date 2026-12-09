import propertyPhoto1 from "../images/property-1.jpg";
import propertyPhoto2 from "../images/property-2.jpg";
import propertyPhoto3 from "../images/property-3.jpg";
import propertyPhoto4 from "../images/property-4.jpg";
import propertyPhoto5 from "../images/property-5.jpg";
import propertyPhoto6 from "../images/property-6.jpg";
import propertyPhoto7 from "../images/property-7.jpg";
import propertyPhoto8 from "../images/property-8.jpg";

const listingsUrl =
  "https://databasesample.com/mock/property-listings/listings?_limit=10";
const propertyPhotos = [
  propertyPhoto1,
  propertyPhoto2,
  propertyPhoto3,
  propertyPhoto4,
  propertyPhoto5,
  propertyPhoto6,
  propertyPhoto7,
  propertyPhoto8,
];

export async function getProperties() {
  const response = await fetch(listingsUrl);
  if (!response.ok) {
    throw new Error(`Listings request failed with status ${response.status}`);
  }

  const listings = await response.json();
  if (!Array.isArray(listings)) {
    throw new Error("Listings response must be an array");
  }

  return listings.map((listing, index) => ({
    id: listing.id,
    title: `Property ${listing.property_id ?? listing.id}`,
    propertyType: "Property",
    status: listing.listing_status,
    location: listing.location,
    bedrooms: listing.bedrooms,
    bathrooms: listing.bathrooms,
    area: listing.area,
    price: listing.current_price,
    image: propertyPhotos[index % propertyPhotos.length],
  }));
}
