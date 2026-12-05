import { getProperties } from "./APIHandler";
import { createPropertyCard } from "./PropertyCard";
import { createElement } from "./utils";

function ListingsView() {
  const listings = createElement("section", { className: "property-grid" });
  listings.appendChild(
    createElement("p", {
      className: "empty-message",
      textContent: "Loading properties...",
    }),
  );
  const search = createElement("input", {
    className: "listing-search",
    type: "search",
    placeholder: "Search property type or listing number",
    "aria-label": "Search property listings",
  });

  let properties = [];

  function renderProperties(query = "") {
    const searchTerm = query.trim().toLowerCase();
    const matches = properties.filter((property) =>
      `${property.title} ${property.propertyType} ${property.location} ${property.id}`
        .toLowerCase()
        .includes(searchTerm),
    );

    listings.replaceChildren(
      ...matches.map((property) => createPropertyCard(property)),
    );

    if (matches.length === 0) {
      listings.appendChild(
        createElement("p", {
          className: "empty-message",
          textContent: "No properties match your search.",
        }),
      );
    }
  }

  search.addEventListener("input", () => renderProperties(search.value));

  getProperties()
    .then((result) => {
      properties = result;
      renderProperties(search.value);
    })
    .catch((error) => {
      listings.appendChild(
        createElement("p", {
          className: "error-message",
          textContent: `Unable to load properties: ${error.message}`,
        }),
      );
    });

  return createElement("div", { className: "content-section listings-view" }, [
    createElement("div", { className: "section-heading" }, [
      createElement("div", {}, [
        createElement("p", {
          className: "section-eyebrow",
          textContent: "Find your next home",
        }),
        createElement("h2", { textContent: "Property listings" }),
      ]),
      search,
    ]),
    listings,
  ]);
}

export default ListingsView;
