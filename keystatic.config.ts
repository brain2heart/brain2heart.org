import { collection, config, fields, singleton } from "@keystatic/core";
import { contentComponents } from "./src/lib/content-components";

/**
 * Keystatic runs in GitHub mode on Vercel: editors sign in with a GitHub
 * account that has write access to this repository, and every save is a
 * commit. Local development can use the filesystem instead by setting
 * PUBLIC_KEYSTATIC_LOCAL=1. PUBLIC_KEYSTATIC_GITHUB_REPO overrides the repo.
 */
const repo =
  import.meta.env.PUBLIC_KEYSTATIC_GITHUB_REPO ??
  "jayjxon/brain2heart.org";
const useLocalStorage = import.meta.env.PUBLIC_KEYSTATIC_LOCAL === "1";

const text = (label: string) =>
  fields.text({ label, validation: { isRequired: true } });
const optionalText = (label: string) => fields.text({ label });
const multiline = (label: string) =>
  fields.text({ label, multiline: true, validation: { isRequired: true } });
const optionalMultiline = (label: string) =>
  fields.text({ label, multiline: true });

const image = (label: string) =>
  fields.image({
    label,
    directory: "public/assets/photos",
    publicPath: "/assets/photos/",
  });

const pageSchema = () => ({
  title: text("Browser title"),
  description: multiline("Search description"),
  content: fields.mdx({
    label: "Page content",
    description:
      "Write the page here. Use the + menu to add a hero, cards, steps or another section, and write normal paragraphs between them.",
    components: contentComponents,
    options: {
      image: {
        directory: "public/assets/photos",
        publicPath: "/assets/photos/",
      },
    },
  }),
});

const fixedPageSchema = () => ({
  title: text("Browser title"),
  description: multiline("Search description"),
  heading: multiline("Heading"),
  lede: multiline("Introduction"),
});

export default config({
  storage: useLocalStorage
    ? { kind: "local" }
    : { kind: "github", repo },
  ui: {
    brand: { name: "brain2heart" },
  },
  singletons: {
    home: singleton({
      label: "Home",
      path: "src/content/pages/home",
      format: { contentField: "content" },
      schema: pageSchema(),
    }),
    about: singleton({
      label: "About",
      path: "src/content/pages/about",
      format: { contentField: "content" },
      schema: pageSchema(),
    }),
    mentorship: singleton({
      label: "Mentorship",
      path: "src/content/pages/mentorship",
      format: { contentField: "content" },
      schema: pageSchema(),
    }),
    chapters: singleton({
      label: "Chapters",
      path: "src/content/pages/chapters",
      format: { contentField: "content" },
      schema: pageSchema(),
    }),
    join: singleton({
      label: "Join us",
      path: "src/content/pages/join",
      format: { contentField: "content" },
      schema: pageSchema(),
    }),
    partner: singleton({
      label: "Partner with us",
      path: "src/content/pages/partner",
      format: { contentField: "content" },
      schema: pageSchema(),
    }),
    meetPage: singleton({
      label: "Meet the team page",
      path: "src/content/fixed-pages/meet",
      format: { data: "yaml" },
      schema: fixedPageSchema(),
    }),
    faqPage: singleton({
      label: "FAQ page",
      path: "src/content/fixed-pages/faq",
      format: { data: "yaml" },
      schema: fixedPageSchema(),
    }),
    contactPage: singleton({
      label: "Contact page",
      path: "src/content/fixed-pages/contact",
      format: { data: "yaml" },
      schema: {
        ...fixedPageSchema(),
        email: optionalText("Contact email"),
        note: optionalMultiline("Note"),
      },
    }),
    donatePage: singleton({
      label: "Donate page",
      path: "src/content/fixed-pages/donate",
      format: { data: "yaml" },
      schema: {
        ...fixedPageSchema(),
        donateEmbedUrl: optionalText("Donation form embed URL"),
        donateUrl: optionalText("Donation page URL"),
        note: optionalMultiline("Note"),
        items: fields.array(
          fields.object({
            title: text("Title"),
            text: multiline("Text"),
          }),
          {
            label: "Where the money goes",
            itemLabel: (props) => props.fields.title.value || "Item",
          },
        ),
      },
    }),
    eventsPage: singleton({
      label: "Events page",
      path: "src/content/fixed-pages/events",
      format: { data: "yaml" },
      schema: {
        ...fixedPageSchema(),
        note: optionalMultiline("Empty state note"),
      },
    }),
  },
  collections: {
    team: collection({
      label: "Team",
      path: "src/content/team/*",
      format: { data: "yaml" },
      slugField: "name",
      schema: {
        name: fields.slug({
          name: { label: "Name", validation: { isRequired: true } },
        }),
        role: text("Role"),
        group: fields.select({
          label: "Group",
          options: [
            { label: "Executive board", value: "executive" },
            { label: "Regional director", value: "regional" },
          ],
          defaultValue: "executive",
        }),
        photo: image("Photo"),
        photoAlt: optionalText("Photo description"),
        initials: optionalText("Initials (when there is no photo)"),
        order: fields.integer({ label: "Order", defaultValue: 0 }),
      },
    }),
    chapters: collection({
      label: "Chapters",
      path: "src/content/chapters/*",
      format: { data: "yaml" },
      slugField: "name",
      schema: {
        name: fields.slug({
          name: { label: "Name", validation: { isRequired: true } },
        }),
        location: text("Location"),
        type: text("Chapter type"),
        photo: image("Photo"),
        photoAlt: text("Photo description"),
        order: fields.integer({ label: "Order", defaultValue: 0 }),
      },
    }),
    faqs: collection({
      label: "FAQs",
      path: "src/content/faqs/*/",
      format: { contentField: "content" },
      slugField: "question",
      schema: {
        question: fields.slug({
          name: {
            label: "Question",
            validation: { isRequired: true },
          },
        }),
        order: fields.integer({ label: "Order", defaultValue: 0 }),
        content: fields.mdx({ label: "Answer", extension: "mdx" }),
      },
    }),
    events: collection({
      label: "Events",
      path: "src/content/events/*",
      format: { data: "yaml" },
      slugField: "title",
      schema: {
        title: fields.slug({
          name: { label: "Title", validation: { isRequired: true } },
        }),
        description: multiline("Description"),
        details: fields.text({
          label: "Event details",
          description:
            "Markdown is supported. This appears on the event's own page.",
          multiline: true,
        }),
        startDate: fields.date({
          label: "Start date",
          validation: { isRequired: true },
        }),
        endDate: fields.date({ label: "End date" }),
        location: optionalText("Location"),
        registrationUrl: fields.text({
          label: "Registration link",
          description: "Full URL, including https://",
          validation: {
            pattern: {
              regex: /^(?:https?:\/\/[^\s]+)?$/i,
              message: "Enter a full URL starting with http:// or https://.",
            },
          },
        }),
        draft: fields.checkbox({ label: "Draft", defaultValue: false }),
      },
    }),
  },
});
