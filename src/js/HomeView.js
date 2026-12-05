import { getProperties } from "./APIHandler";
import { createPropertyCard } from "./PropertyCard";
import { createElement } from "./utils";

function HomeView() {
  const featuredProperties = createElement("section", {
    className: "property-grid",
  });
  featuredProperties.appendChild(
    createElement("p", {
      className: "empty-message",
      textContent: "Loading properties...",
    }),
  );

  getProperties()
    .then((properties) => {
      featuredProperties.replaceChildren();
      properties.slice(0, 4).forEach((property) => {
        featuredProperties.appendChild(createPropertyCard(property));
      });

      if (properties.length === 0) {
        featuredProperties.appendChild(
          createElement("p", {
            className: "empty-message",
            textContent: "There are no active properties right now.",
          }),
        );
      }
    })
    .catch((error) => {
      featuredProperties.appendChild(
        createElement("p", {
          className: "error-message",
          textContent: `Unable to load properties: ${error.message}`,
        }),
      );
    });

  const hero = createElement("section", { className: "hero" }, [
    createElement("p", {
      className: "hero-eyebrow",
      textContent: "A better way to find your next home",
    }),
    createElement("h2", {
      textContent: "Find a place that feels like yours.",
    }),
    createElement("p", {
      textContent:
        "Explore active property listings, each with a photo to help you picture your next home.",
    }),
    createElement("a", {
      className: "primary-link",
      href: "#/listings",
      textContent: "Browse properties",
    }),
  ]);
  const featuredHeading = createElement(
    "div",
    {
      className: "section-heading",
    },
    [
      createElement("div", {}, [
        createElement("p", {
          className: "section-eyebrow",
          textContent: "Hand-picked for you",
        }),
        createElement("h2", { textContent: "Featured properties" }),
      ]),
      createElement("a", {
        className: "text-link",
        href: "#/listings",
        textContent: "View all listings",
      }),
    ],
  );

  return createElement("div", { className: "home-view" }, [
    hero,
    createElement("section", { className: "content-section" }, [
      featuredHeading,
      featuredProperties,
    ]),
  ]);
}

export default HomeView;
