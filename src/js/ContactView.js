import { createElement } from "./utils";

const contactEmail = "";

function ContactView() {
  const status = createElement("p", {
    className: "contact-status",
    role: "status",
  });
  const form = createElement("form", { className: "contact-form" }, [
    createElement("label", { htmlFor: "contact-name", textContent: "Name" }),
    createElement("input", {
      id: "contact-name",
      name: "name",
      type: "text",
      autocomplete: "name",
      required: true,
    }),
    createElement("label", { htmlFor: "contact-email", textContent: "Email" }),
    createElement("input", {
      id: "contact-email",
      name: "email",
      type: "email",
      autocomplete: "email",
      required: true,
    }),
    createElement("label", {
      htmlFor: "contact-subject",
      textContent: "What can we help with?",
    }),
    createElement("select", { id: "contact-subject", name: "subject" }, [
      createElement("option", {
        value: "Property enquiry",
        textContent: "Property enquiry",
      }),
      createElement("option", {
        value: "Viewing request",
        textContent: "Viewing request",
      }),
      createElement("option", { value: "Other", textContent: "Other" }),
    ]),
    createElement("label", {
      htmlFor: "contact-message",
      textContent: "Message",
    }),
    createElement("textarea", {
      id: "contact-message",
      name: "message",
      rows: 6,
      required: true,
    }),
    createElement("button", {
      className: "contact-submit",
      type: "submit",
      textContent: "Send message",
    }),
    status,
  ]);

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!contactEmail) {
      status.textContent =
        "The contact email is not configured yet, so your message was not sent.";
      return;
    }

    const formData = new FormData(form);
    const body = [
      `Name: ${formData.get("name")}`,
      `Email: ${formData.get("email")}`,
      "",
      formData.get("message"),
    ].join("\n");
    const query = new URLSearchParams({
      subject: `Haven & Home: ${formData.get("subject")}`,
      body,
    });

    window.location.href = `mailto:${contactEmail}?${query.toString()}`;
    status.textContent = "Opening your email app...";
  });

  return createElement(
    "section",
    { className: "content-section contact-view" },
    [
      createElement("div", { className: "contact-intro" }, [
        createElement("p", {
          className: "section-eyebrow",
          textContent: "We're here to help",
        }),
        createElement("h2", { textContent: "Contact us" }),
        createElement("p", {
          textContent:
            "Ask us about a property, arrange a viewing, or send a general question.",
        }),
        createElement("p", {
          className: "contact-setup-note",
          textContent:
            "The contact form will open your email app once a public contact address is configured.",
        }),
      ]),
      form,
    ],
  );
}

export default ContactView;
