import ShowcaseSection, { ShowcaseItem } from "./ShowcaseSection";

const patents: ShowcaseItem[] = [
  {
    title:
      "Violence Detection: Improved AI/ML Approach for Real-Time CCTV Monitoring",
    subtitle: "Nithin Rontala, et al.",
    footerLabel: "Patent Number & Year",
    tags: ["Patent Application No: 202341029626", "2023"],
    description:
      "Developed an improved artificial intelligence and machine learning algorithm to detect percentages of violence and non-violence from real-time CCTV monitoring feeds, enabling automated threat alerts with high inference speed.",
    image: "/images/violence.png",
    link: "https://search.patentassist.ai/patents/in/202341029626",
  },
];

const Patents = () => {
  return (
    <ShowcaseSection
      id="patents"
      heading={
        <>
          Patents <span>&amp; Innovations</span>
        </>
      }
      items={patents}
      itemNoun="patents"
    />
  );
};

export default Patents;
