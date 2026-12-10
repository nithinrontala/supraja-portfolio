import ShowcaseSection, { ShowcaseItem } from "./ShowcaseSection";

const publications: ShowcaseItem[] = [
  {
    title:
      "Automated Bot Detection on Twitter Using URL Patterns and Learning Automata",
    subtitle: "Nithin Rontala, et al.",
    footerLabel: "Journal / Conference",
    footerText:
      "International Journal of Engineering Technology & Management Sciences (IJETMS), Vol. 8, Issue 3, 2024",
    link: "https://doi.org/10.46647/ijetms.2024.v08i03.025",
    description:
      "Research publication proposing an automated bot classification method analyzing URL patterns, domain reputations, and learning automata to identify automated bot behavior on social media with high precision.",
    image: "/images/twitter.png",
  },
  {
    title:
      "Speaking Hands: Advancing Communication with Gesture Recognition Systems",
    subtitle: "Nithin Rontala, et al.",
    footerLabel: "Journal / Conference",
    footerText:
      "International Conference on Computational Intelligence and Communication Networks (ICCICN-24)",
    link: "https://github.com/nithinrontala",
    description:
      "Presented a deep learning vision system for real-time sign and hand gesture classification to facilitate accessible and intuitive communication for hearing and speech impaired individuals.",
    image: "/images/gesture.png",
  },
];

const Publications = () => {
  return (
    <ShowcaseSection
      id="publications"
      heading={
        <>
          Research <span>Publications</span>
        </>
      }
      items={publications}
      scrollable
      itemNoun="publications"
    />
  );
};

export default Publications;
