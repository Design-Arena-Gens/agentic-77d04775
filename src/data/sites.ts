export type SiteType = "row crop" | "livestock" | "storage" | "processing";
export type SiteStatus = "stable" | "attention" | "investigate";

export type Site = {
  id: string;
  name: string;
  county: string;
  type: SiteType;
  status: SiteStatus;
};

export const demoSites: Site[] = [
  {
    id: "ne-story",
    name: "Story County North",
    county: "Story",
    type: "row crop",
    status: "attention"
  },
  {
    id: "humboldt-bins",
    name: "Humboldt Grain Campus",
    county: "Humboldt",
    type: "storage",
    status: "stable"
  },
  {
    id: "boone-feedlot",
    name: "Boone River Feedlot",
    county: "Boone",
    type: "livestock",
    status: "investigate"
  }
];
