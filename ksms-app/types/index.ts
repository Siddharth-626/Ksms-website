export interface Teacher {
  id: string;
  name: string;
  subject: string;
  qualification: string;
  experience: number; // in years
  photoUrl: string;
  bio?: string;
}

export interface Statistic {
  id: string;
  value: number;
  suffix: string;
  label: string;
  icon: string;
}

export interface SchoolHighlight {
  id: string;
  icon: string;
  title: string;
  description: string;
}

export interface SportCategory {
  id: string;
  name: string;
  icon: string;
  description: string;
}

export interface TimelineItem {
  id: string;
  year: string;
  title: string;
  description: string;
}

export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  category: "campus" | "sports" | "academics" | "events";
}

export interface NavLink {
  label: string;
  href: string;
}

export interface ContactInfo {
  address: string;
  phones: string[];
  email: string;
  officeTimings: {
    weekdays: string;
    saturday: string;
    sunday: string;
  };
}
