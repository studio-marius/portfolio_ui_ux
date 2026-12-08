export type SiteOwner = {
  name: string;
  firstName: string;
  initials: string;
  jobTitle: string;
  email: string;
  phone: string;
  location: string;
  /** ISO country code of the location, for search engines. */
  countryCode: string;
  /** Profiles on other sites, e.g. GitHub. Search engines link them to the owner. */
  profileUrls: string[];
};
