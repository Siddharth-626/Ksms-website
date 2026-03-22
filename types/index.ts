export type Stat = { label: string; value: number; suffix?: string };

export type Teacher = {
  id: string;
  name: string;
  role: string;
  specialization: string;
  experience: string;
};

export type Testimonial = {
  id: string;
  parentName: string;
  childGrade: string;
  quote: string;
};

export type Sport = {
  name: string;
  description: string;
};

export type Achievement = {
  id: string;
  title: string;
  detail: string;
};
