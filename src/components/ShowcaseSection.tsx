import { ReactNode, useRef } from "react";
import { MdArrowBack, MdArrowForward, MdArrowOutward } from "react-icons/md";
import "./styles/Work.css";

export interface ShowcaseItem {
  title: string;
  subtitle: string;
  description: string;
  footerLabel: string;
  tags?: string[];
  footerText?: string;
  image?: string;
  link?: string;
}

interface ShowcaseSectionProps {
  id: string;
  heading: ReactNode;
  items: ShowcaseItem[];
  scrollable?: boolean;
  itemNoun?: string;
}

const ShowcaseSection = ({
  id,
  heading,
  items,
  scrollable = false,
  itemNoun = "items",
}: ShowcaseSectionProps) => {
  const scrollRef = useRef<HTMLDivElement | null>(null);

  const handleScroll = (direction: "left" | "right") => {
    const container = scrollRef.current;
    if (!container) return;
    const gap = parseFloat(getComputedStyle(container).columnGap || "0");
    const step = container.clientWidth + gap;
    container.scrollBy({
      left: direction === "left" ? -step : step,
      behavior: "smooth",
    });
  };

  return (
    <div className="work-section" id={id}>
      <div className="work-container section-container">
        <div className="work-header-row">
          <h2>{heading}</h2>
          {scrollable && items.length > 1 && (
            <div className="projects-scroll-controls">
              <button
                type="button"
                className="projects-scroll-btn"
                onClick={() => handleScroll("left")}
                aria-label={`Scroll ${itemNoun} left`}
                data-cursor="disable"
              >
                <MdArrowBack />
              </button>
              <button
                type="button"
                className="projects-scroll-btn"
                onClick={() => handleScroll("right")}
                aria-label={`Scroll ${itemNoun} right`}
                data-cursor="disable"
              >
                <MdArrowForward />
              </button>
            </div>
          )}
        </div>

        <div
          className={scrollable ? "projects-scroll" : "patents-grid"}
          ref={scrollable ? scrollRef : undefined}
        >
          {items.map((item, index) => (
            <article className="project-card project-slide-card" key={item.title}>
              <div className="patent-card-content">
                <div className="project-card-top">
                  <div className="project-card-header">
                    <span className="project-number">0{index + 1}</span>
                    {item.link && (
                      <a
                        className="project-link-btn"
                        href={item.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`View ${item.title}`}
                        data-cursor="disable"
                      >
                        <MdArrowOutward />
                      </a>
                    )}
                  </div>

                  <div className="project-card-body">
                    <h4>{item.title}</h4>
                    <p className="project-category">{item.subtitle}</p>
                    <p className="project-desc">{item.description}</p>
                  </div>
                </div>

                <div className="project-card-footer">
                  <span className="tools-label">{item.footerLabel}</span>
                  {item.tags && item.tags.length > 0 && (
                    <div className="project-tags">
                      {item.tags.map((tag) => (
                        <span className="project-tag" key={tag}>
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                  {item.footerText && (
                    <p className="project-meta-text">{item.footerText}</p>
                  )}
                </div>
              </div>

              {item.image && (
                <div className="project-side-image-wrap">
                  <img src={item.image} alt={item.title} />
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ShowcaseSection;
