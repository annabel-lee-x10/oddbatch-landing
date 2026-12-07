export type App = {
  slug: string;
  name: string;
  tagline: string;
  url: string;
  category?: string;
  platform?: string;
  // true: the shelf links straight to url, with no /apps/[slug] page.
  direct?: boolean;
};

export const apps: App[] = [
  {
    slug: "fluxcareers",
    name: "FluxCareers",
    tagline: "Tailor your CV in minutes.",
    url: "https://fluxcareers.oddbatch.app",
    category: "tool",
    platform: "Web",
  },
  // promptVault is off the shelf for now. It comes back once it has moved
  // to its oddbatch address (https://promptvault.oddbatch.app).
  // To restore, uncomment the entry below and update its url to that address.
  // {
  //   slug: "promptvault",
  //   name: "promptVault",
  //   tagline: "Your local prompt library.",
  //   url: "https://promptvault.anaken.one",
  //   category: "tool",
  // },
  {
    slug: "fourfold",
    name: "FourFold",
    tagline: "A planner that sorts tasks into four quadrants, with Kanban boards and a calendar.",
    url: "https://apps.apple.com/app/id6840250932",
    platform: "iOS",
  },
  {
    slug: "munkibsidestudios",
    name: "Munki B-Side Studios",
    tagline: "Animated stickers of nine cats, with a quiz and two small games.",
    url: "https://munkibsidestudios.oddbatch.app",
    category: "stickers",
    platform: "Web",
    direct: true,
  },
];
