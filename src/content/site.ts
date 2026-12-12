// All page copy lives here. Edit this file to change text, add a course or update the team.

export const site = {
  name: "ComeAchieve",
  tagline: "From Skills to Success.",
  url: "https://comeachieve.com/",
  description:
    "Hybrid upskilling for working engineers. Cloud, data and AI programs with hands-on labs, mentorship and career support.",
};

export const nav = [
  { label: "Journey", href: "#journey" },
  { label: "Programs", href: "#programs" },
  { label: "Approach", href: "#approach" },
  { label: "Careers", href: "#careers" },
  { label: "Stories", href: "#stories" },
  { label: "Team", href: "#team" },
];

export const tools = [
  "BigQuery",
  "Dataflow",
  "Pub/Sub",
  "Dataproc",
  "Cloud Composer",
  "Cloud Storage",
  "Apache Spark",
  "Apache Airflow",
  "Apache Beam",
  "Python",
  "SQL",
  "Cloud Spanner",
  "Bigtable",
];

export const journey = [
  { step: "Assess", line: "Find your skill gaps." },
  { step: "Upskill", line: "Learn live and at your pace." },
  { step: "Practice", line: "Build in real cloud labs." },
  { step: "Certify", line: "Earn proof that verifies." },
  { step: "Prepare", line: "Rehearse senior interviews." },
  { step: "Apply", line: "Step into your next role." },
];

export { programs, tracks, programsByTrack, statusLabel } from "./programs";
export type { Program, Track } from "./programs";

export const approach = [
  { title: "Live with experts", line: "Instructor-led evening and weekend sessions.", size: "lg" },
  { title: "Self-paced", line: "Recorded lessons that fit a full-time job.", size: "sm" },
  { title: "Cloud labs", line: "Hands-on work in real environments.", size: "sm" },
  { title: "1-on-1 mentorship", line: "Guidance from people who have done the job.", size: "sm" },
  { title: "Capstone", line: "A production-grade project for your portfolio.", size: "sm" },
] as const;

export const careers = [
  { title: "Mock interviews", line: "1-on-1 technical rounds with panel-style feedback." },
  { title: "System design", line: "Architecture and scale, practised on real scenarios." },
  { title: "Resume & LinkedIn", line: "A profile repositioned for senior roles." },
  { title: "Referrals", line: "Introductions to hiring partners where there is a fit." },
];

export const careerNote = "We prepare you and open doors. The offer is yours to earn.";

export const team = [
  { name: "Sandeep", role: "Co-Founder & Executive Director", photo: "/team/sandeep.webp", phone: "+91 95733 78377", tel: "+919573378377", email: "sandeep@comeachieve.com" },
  { name: "Rohith Sreeram", role: "Co-Founder & Executive Director", photo: "/team/rohith.webp", phone: "+91 91212 90393", tel: "+919121290393", email: "rohith@comeachieve.com" },
];

export type Testimonial = { quote: string; name: string; role: string; program: string; photo?: string };

// Add real student quotes here (with permission). While this list is empty, the section shows the outcomes message below.
export const testimonials: Testimonial[] = [];

export const outcomes = {
  title: "Engineers we've trained are",
  accent: "already moving up.",
  line: "Our first batches have completed training, and several have moved into new roles. Their stories will be here soon.",
  points: ["Batches completed", "Engineers placed in new roles", "Hybrid: live and self-paced"],
};

export const contacts = [
  { name: "Sandeep", phone: "+91 95733 78377", tel: "+919573378377", email: "sandeep@comeachieve.com" },
  { name: "Rohith Sreeram", phone: "+91 91212 90393", tel: "+919121290393", email: "rohith@comeachieve.com" },
];

// Enquiry form opens WhatsApp with the details pre-filled. Change the number here.
export const enquiryWhatsApp = "919573378377";
export const enquiryEmail = "sandeep@comeachieve.com";
