import { fields } from "@keystatic/core";
import { block, repeating, wrapper } from "@keystatic/core/content-components";

const requiredText = (label: string, description?: string) =>
  fields.text({
    label,
    description,
    validation: { isRequired: true },
  });

const optionalText = (label: string, description?: string) =>
  fields.text({ label, description });

const requiredMultiline = (label: string, description?: string) =>
  fields.text({
    label,
    description,
    multiline: true,
    validation: { isRequired: true },
  });

const optionalMultiline = (label: string, description?: string) =>
  fields.text({ label, description, multiline: true });

const image = (label: string, description?: string) =>
  fields.image({
    label,
    description,
    directory: "public/assets/photos",
    publicPath: "/assets/photos/",
  });

const requiredImage = (label: string, description?: string) =>
  fields.image({
    label,
    description,
    directory: "public/assets/photos",
    publicPath: "/assets/photos/",
    validation: { isRequired: true },
  });

const tone = () =>
  fields.select({
    label: "Background",
    description: "The colour behind this section.",
    options: [
      { label: "Sand (default)", value: "sand" },
      { label: "Blush pink", value: "blush" },
      { label: "Warm stone", value: "stone" },
    ],
    defaultValue: "sand",
  });

const anchor = () =>
  fields.text({
    label: "Anchor id",
    description:
      "Optional, for links that jump to this section. Use lowercase, for example impact.",
  });

const buttonVariant = () =>
  fields.select({
    label: "Style",
    options: [
      { label: "Primary", value: "primary" },
      { label: "Outline", value: "ghost" },
      { label: "Light", value: "light" },
      { label: "Text link", value: "link" },
    ],
    defaultValue: "primary",
  });

const photoPosition = () =>
  fields.select({
    label: "Photo position",
    description: "Which side of the text the photo sits on.",
    options: [
      { label: "Right", value: "right" },
      { label: "Left", value: "left" },
    ],
    defaultValue: "right",
  });

const photoShape = () =>
  fields.select({
    label: "Photo shape",
    options: [
      { label: "Landscape", value: "landscape" },
      { label: "Portrait", value: "portrait" },
      { label: "Plain", value: "plain" },
      { label: "Small card", value: "card" },
    ],
    defaultValue: "landscape",
  });

/**
 * Components available from the + menu in every page body.
 *
 * The names here are the JSX tag names written into the MDX files and mapped
 * to Astro components in src/components/mdx.ts. Container components use
 * children so editors can write naturally inside them, instead of filling in
 * an array field for every button or card.
 *
 * MDX only parses children as block content when there is a blank line
 * between the tags. Without blank lines the child is an inline
 * mdxJsxTextElement, which a block component cannot contain.
 */
export const contentComponents = {
  Hero: repeating({
    label: "Hero",
    description:
      "The large opening section at the top of a page. Add a Button row inside it for the main links.",
    children: ["ButtonGroup"],
    schema: {
      heading: requiredMultiline(
        "Headline",
        "Put each line of the headline on its own line.",
      ),
      lede: requiredMultiline("Introduction"),
      image: requiredImage("Photo"),
      imageAlt: requiredText(
        "Photo description",
        "Describe the photo for screen readers and when it does not load.",
      ),
      dotImage: image("Small circular photo", "Optional."),
      dotAlt: optionalText("Small photo description"),
      badgeValue: optionalText("Badge value", "For example 130+."),
      badgeLabel: optionalText("Badge label", "For example students worldwide."),
      note: optionalText("Small note"),
    },
  }),

  PageHeader: repeating({
    label: "Page header",
    description:
      "The heading at the top of an inner page. Add a Button row inside it when the page has actions.",
    children: ["ButtonGroup"],
    schema: {
      heading: requiredMultiline(
        "Headline",
        "Put each line of the headline on its own line.",
      ),
      lede: requiredMultiline("Introduction"),
    },
  }),

  Marquee: block({
    label: "Ticker",
    description:
      "A narrow animated strip of short facts. Keep each item to a few words.",
    schema: {
      items: requiredMultiline("Items", "One item per line."),
    },
  }),

  Cards: repeating({
    label: "Card grid",
    description:
      "A row of cards. Add one Card per item and write the description inside each card.",
    children: ["Card"],
    validation: { children: { min: 1 } },
    schema: {
      heading: requiredText("Heading"),
      intro: optionalMultiline("Introduction"),
      id: anchor(),
      tone: tone(),
    },
  }),

  Card: wrapper({
    label: "Card",
    description:
      "One card. Set the title and optional link, then write the description inside.",
    schema: {
      title: requiredText("Title"),
      href: optionalText(
        "Link",
        "A page path such as /mentorship/. Leave empty for a card that does not link anywhere.",
      ),
      linkLabel: optionalText(
        "Link label",
        "The small line at the bottom, for example Learn more.",
      ),
    },
  }),

  Split: wrapper({
    label: "Text with photo",
    description:
      "A section with text beside a photo. Write the body inside, then add a Button row for actions.",
    schema: {
      heading: requiredText("Heading"),
      media: image("Photo"),
      mediaAlt: optionalText("Photo description"),
      caption: optionalText("Caption"),
      mediaPosition: photoPosition(),
      mediaStyle: photoShape(),
      id: anchor(),
      tone: tone(),
    },
  }),

  Columns: repeating({
    label: "Columns",
    description:
      "Two or three side-by-side columns of text. Add one Column per column.",
    children: ["Column"],
    validation: { children: { min: 1, max: 3 } },
    schema: {
      heading: requiredText("Heading"),
      intro: optionalMultiline("Introduction"),
      id: anchor(),
      tone: tone(),
    },
  }),

  Column: wrapper({
    label: "Column",
    description: "One column. Write the text inside.",
    schema: {
      heading: optionalText("Heading"),
      card: fields.checkbox({
        label: "Show in a card",
        defaultValue: false,
      }),
    },
  }),

  Quote: block({
    label: "Quote",
    description: "A large pull quote with a circular photo.",
    schema: {
      quote: requiredMultiline("Quote"),
      attribution: requiredText("Attribution"),
      image: requiredImage("Photo"),
      imageAlt: requiredText("Photo description"),
    },
  }),

  Stats: block({
    label: "Stats and impact",
    description:
      "A row of four big numbers, with an optional list and photo below.",
    schema: {
      heading: requiredText("Heading"),
      intro: optionalMultiline("Introduction"),
      stats: requiredMultiline(
        "Numbers",
        "One per line, written as value | label. For example: 17 | states reached.",
      ),
      listHeading: optionalText("List heading"),
      bullets: optionalMultiline("List items", "One item per line. Optional."),
      asideImage: image("Photo beside the list", "Optional."),
      asideAlt: optionalText("Photo description"),
      asideCaption: optionalMultiline("Photo caption"),
      id: anchor(),
      tone: tone(),
    },
  }),

  Feature: wrapper({
    label: "Feature",
    description:
      "A photo beside a longer piece of text. Write the body inside, then add a Button row for actions.",
    schema: {
      heading: requiredText("Heading"),
      image: requiredImage("Photo"),
      imageAlt: requiredText("Photo description"),
      id: anchor(),
      tone: tone(),
    },
  }),

  Steps: repeating({
    label: "Numbered steps",
    description:
      "A numbered process. Add one Step per stage, and an optional Button row at the end.",
    children: ["Step", "ButtonGroup"],
    validation: { children: { min: 1 } },
    schema: {
      heading: requiredText("Heading"),
      intro: optionalMultiline("Introduction"),
      body: optionalMultiline("Body", "Optional text shown above the steps."),
      id: anchor(),
      tone: tone(),
    },
  }),

  Step: wrapper({
    label: "Step",
    description: "One numbered step. Write the detail inside.",
    schema: {
      title: requiredText("Title"),
    },
  }),

  Units: repeating({
    label: "Curriculum units",
    description:
      "A numbered list of units. Add one Unit per subject, and an optional Button row at the end.",
    children: ["Unit", "ButtonGroup"],
    validation: { children: { min: 1 } },
    schema: {
      heading: requiredText("Heading"),
      intro: optionalMultiline("Introduction"),
      id: anchor(),
      tone: tone(),
    },
  }),

  Unit: wrapper({
    label: "Unit",
    description: "One curriculum unit. Write its name inside.",
    schema: {},
  }),

  ChapterGrid: block({
    label: "Chapter grid",
    description:
      "The chapter cards. They come from the Chapters collection, so there is nothing to fill in here except the heading.",
    schema: {
      heading: requiredText("Heading"),
      intro: optionalMultiline("Introduction"),
      id: anchor(),
      tone: tone(),
    },
  }),

  BrandPlaque: block({
    label: "Logo plaque",
    description: "A single centred logo, for example the organisation mark.",
    schema: {
      image: requiredImage("Logo"),
      alt: requiredText("Image description"),
    },
  }),

  CtaBand: repeating({
    label: "Call to action band",
    description:
      "The dark band near the bottom of a page. Add a Button row inside it.",
    children: ["ButtonGroup"],
    schema: {
      heading: requiredText("Heading"),
      body: optionalMultiline("Body"),
      id: anchor(),
    },
  }),

  ButtonGroup: repeating({
    label: "Button row",
    description: "Holds one or more buttons side by side.",
    children: ["Button"],
    validation: { children: { min: 1 } },
    schema: {},
  }),

  Button: wrapper({
    label: "Button",
    description:
      "A link shown as a button. Set the link and style, then write the button text inside.",
    schema: {
      href: requiredText(
        "Link",
        "A page path such as /mentorship/, an email address, or a full https:// link.",
      ),
      variant: buttonVariant(),
    },
  }),
};
