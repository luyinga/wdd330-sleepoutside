import { createElement } from "./utils";

const favoritesKey = "favoriteProperties";

export function getFavoritePropertyIds() {
  const favorites = JSON.parse(localStorage.getItem(favoritesKey) || "[]");
  return Array.isArray(favorites) ? favorites : [];
}

function updateFavoriteProperty(id, isFavorite) {
  const favorites = getFavoritePropertyIds().filter(
    (favoriteId) => favoriteId !== id,
  );

  if (isFavorite) {
    favorites.push(id);
  }

  localStorage.setItem(favoritesKey, JSON.stringify(favorites));
}

function formatPrice(price) {
  if (typeof price !== "number" || !Number.isFinite(price)) {
    return "Price unavailable";
  }

  return `R ${new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 0,
  }).format(price)}`;
}

function formatFeature(value, label) {
  if (!Number.isFinite(value)) {
    return `${label} unavailable`;
  }

  const singularLabel = label.endsWith("s") ? label.slice(0, -1) : label;
  return `${value} ${value === 1 ? singularLabel : label}`;
}

export function createPropertyCard(property, { onFavoriteChange } = {}) {
  const isInitiallyFavorite = getFavoritePropertyIds().includes(property.id);
  const imageArea = createElement("div", { className: "property-image-area" }, [
    createElement("img", {
      className: "property-image",
      src: property.image,
      alt: `Photo of a ${property.title.toLowerCase()}`,
      loading: "lazy",
      decoding: "async",
    }),
  ]);
  const favoriteButton = createElement("button", {
    className: "favorite-button",
    type: "button",
    textContent: isInitiallyFavorite ? "Saved" : "Save",
    "aria-label": isInitiallyFavorite
      ? `Remove ${property.title} from saved properties`
      : `Save ${property.title}`,
    "aria-pressed": String(isInitiallyFavorite),
    onclick: () => {
      const isFavorite = favoriteButton.getAttribute("aria-pressed") !== "true";
      updateFavoriteProperty(property.id, isFavorite);
      favoriteButton.setAttribute("aria-pressed", String(isFavorite));
      favoriteButton.setAttribute(
        "aria-label",
        `${isFavorite ? "Remove" : "Save"} ${property.title}${
          isFavorite ? " from saved properties" : ""
        }`,
      );
      favoriteButton.textContent = isFavorite ? "Saved" : "Save";
      onFavoriteChange?.(isFavorite);
    },
  });

  const card = createElement("article", { className: "property-card" }, [
    imageArea,
    createElement("div", { className: "property-card-content" }, [
      createElement("div", { className: "property-card-heading" }, [
        createElement("div", {}, [
          createElement("p", {
            className: "property-type",
            textContent: `${property.propertyType} | Listing #${property.id}${
              property.status ? ` | ${property.status}` : ""
            }`,
          }),
          createElement("h3", { textContent: property.title }),
        ]),
        favoriteButton,
      ]),
      createElement("p", {
        className: "property-location",
        textContent: property.location || "Location details unavailable",
      }),
      createElement("p", {
        className: "property-price",
        textContent: formatPrice(property.price),
      }),
      createElement("ul", { className: "property-features" }, [
        createElement("li", {
          textContent: formatFeature(property.bedrooms, "bedrooms"),
        }),
        createElement("li", {
          textContent: formatFeature(property.bathrooms, "bathrooms"),
        }),
        createElement("li", {
          textContent: Number.isFinite(property.area)
            ? `${property.area.toLocaleString()} sq ft`
            : "Area unavailable",
        }),
      ]),
    ]),
  ]);

  return card;
}
