export const NAV_ITEMS = [
  { label: "Model", href: "#model" },
  { label: "Architecture", href: "#architecture" },
  { label: "Solutions", href: "#solutions" },
  { label: "Economics", href: "#economics" },
  { label: "Why Ferrite", href: "#why" },
  { label: "Contact", href: "#contact" },
] as const;

export const PRIMARY_CTA = "Design Your First System";
export const PRIMARY_CTA_LONG = "Design Your First Adaptive System";
export const SECONDARY_CTA = "See How Ferrite Works";
export const TALK_CTA = "Talk Through Your Use Case";

export const ARCHITECTURE = [
  {
    name: "Frame",
    fullName: "Ferrite Frame",
    role: "Experience layer",
    short: "Where your team works.",
    long:
      "The common operating environment where your team accesses the software built around your business.",
    accent: "blue",
  },
  {
    name: "Core",
    fullName: "Ferrite Core",
    role: "Client-side infrastructure",
    short: "Runs in your environment.",
    long:
      "Deployable infrastructure installed in your operating environment to support deployment, governance, monitoring, scaling, and service.",
    accent: "teal",
  },
  {
    name: "Fabric",
    fullName: "Ferrite Fabric",
    role: "Connection layer",
    short: "Connects the system.",
    long:
      "The secure connective layer between your deployed environment and Ferrite's build-and-service engine.",
    accent: "violet",
  },
  {
    name: "Forge",
    fullName: "Ferrite Forge",
    role: "Production & service",
    short: "Powers the service.",
    long:
      "Centralized environment where Ferrite builds, tests, enhances, and services software at scale.",
    accent: "amber",
  },
] as const;
