import { createElement } from "./utils";
import { initRouter } from "./router";

function Header() {
  const appTitle = createElement("h1", {
    textContent: "Haven & Home",
    className: "heading",
  });

  const homeLink = createElement("a", {
    href: "#/home",
    textContent: "Home",
  });
  const listingsLink = createElement("a", {
    href: "#/listings",
    textContent: "Listings",
  });
  const favoritesLink = createElement("a", {
    href: "#/favorites",
    textContent: "Saved homes",
  });
  const registerLink = createElement("a", {
    href: "/register.html",
    textContent: "Register",
  });
  const contactLink = createElement("a", {
    href: "#/contact",
    textContent: "Contact",
  });

  const nav = createElement("nav", {}, [
    homeLink,
    listingsLink,
    favoritesLink,
    registerLink,
    contactLink,
  ]);

  return createElement("header", {}, [appTitle, nav]);
}

function Footer() {
  const copyright = createElement("span", {
    textContent: `© ${new Date().getFullYear()} Haven & Home`,
  });

  const footerP = createElement("p", {
    textContent: "Find a home. Imagine what's possible.",
  });

  return createElement("footer", {}, [copyright, footerP]);
}

function App() {
  const main = createElement("main", {}, []);

  initRouter(main);

  return createElement("div", {}, [Header(main), main, Footer()]);
}

document.getElementById("root").appendChild(App());

export default App;
