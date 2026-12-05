import { getProperties } from "./APIHandler";
import { createPropertyCard, getFavoritePropertyIds } from "./PropertyCard";
import { createElement } from "./utils";

function FavoritePropertiesView() {
  const favoritesSection = createElement("section", {
    className: "property-grid",
  });
  favoritesSection.appendChild(
    createElement("p", {
      className: "empty-message",
      textContent: "Loading saved properties...",
    }),
  );

  getProperties()
    .then((properties) => {
      favoritesSection.replaceChildren();
      const favoriteIds = getFavoritePropertyIds();
      const favorites = properties.filter((property) =>
        favoriteIds.includes(property.id),
      );

      if (favorites.length === 0) {
        favoritesSection.appendChild(
          createElement("p", {
            className: "empty-message",
            textContent:
              "You have not saved any properties yet. Browse listings and save the ones you like.",
          }),
        );
        return;
      }

      favorites.forEach((property) => {
        let card;
        card = createPropertyCard(property, {
          onFavoriteChange: (isFavorite) => {
            if (!isFavorite) {
              card.remove();
            }
            if (favoritesSection.children.length === 0) {
              favoritesSection.appendChild(
                createElement("p", {
                  className: "empty-message",
                  textContent: "You have no saved properties.",
                }),
              );
            }
          },
        });
        favoritesSection.appendChild(card);
      });
    })
    .catch((error) => {
      favoritesSection.appendChild(
        createElement("p", {
          className: "error-message",
          textContent: `Unable to load saved properties: ${error.message}`,
        }),
      );
    });

  return createElement("div", { className: "content-section favorites-view" }, [
    createElement("div", { className: "section-heading" }, [
      createElement("div", {}, [
        createElement("p", {
          className: "section-eyebrow",
          textContent: "Your shortlist",
        }),
        createElement("h2", { textContent: "Saved properties" }),
      ]),
    ]),
    favoritesSection,
  ]);
}

export default FavoritePropertiesView;
