import { fields } from "@keystatic/core";

// Shared field factories for keystatic.config.ts and content-components.ts.
// Keeping them in one place means the editor schema and the MDX component
// schema cannot drift apart.

export const text = (label: string, description?: string) =>
  fields.text({
    label,
    description,
    validation: { isRequired: true },
  });

export const optionalText = (label: string, description?: string) =>
  fields.text({ label, description });

export const multiline = (label: string, description?: string) =>
  fields.text({
    label,
    description,
    multiline: true,
    validation: { isRequired: true },
  });

export const optionalMultiline = (label: string, description?: string) =>
  fields.text({ label, description, multiline: true });

export const image = (label: string, description?: string) =>
  fields.image({
    label,
    description,
    directory: "public/assets/photos",
    publicPath: "/assets/photos/",
  });

export const requiredImage = (label: string, description?: string) =>
  fields.image({
    label,
    description,
    directory: "public/assets/photos",
    publicPath: "/assets/photos/",
    validation: { isRequired: true },
  });

// Names used by the MDX component schema.
export const requiredText = text;
export const requiredMultiline = multiline;
