export const about = {
  headline: ["Independent by choice.", "Experienced by design."],
  paragraphs: [
    "I’m João, a software engineer from Portugal with nearly a decade of experience building digital experiences for brands around the world.",
    "I care about the little things — thoughtful design, clean code, and websites that are genuinely enjoyable to use. When I’m not building things, you’ll probably find me out exploring with Lena.",
  ],
} as const;

export const services = [
  {
    index: "01",
    title: "Websites",
    text: "Beautiful, fast websites tailored to your business.",
    intent: "web-design",
  },
  {
    index: "02",
    title: "E-commerce",
    text: "Online stores designed to turn visitors into customers.",
    intent: "ecommerce",
  },
  {
    index: "03",
    title: "Web Applications",
    text: "Powerful, intuitive applications built to scale.",
    intent: "frontend",
  },
] as const;

/**
 * Company names are professional experience, not studio clients.
 * Dates stay unpublished until they are confirmed.
 */
export const experience = [
  { name: "Farfetch", mark: "farfetch" },
  { name: "Reddit", mark: "reddit" },
  { name: "10up", mark: "tenup" },
  { name: "Personio", mark: "personio" },
] as const;
