import { useEffect, useState } from "react";

import About from "./About";
import Career from "./Career";
import Contact from "./Contact";
import Experience from "./Experience";
import Cursor from "./Cursor";
import Landing from "./Landing";
import Navbar from "./Navbar";
import SocialIcons from "./SocialIcons";
import WhatIDo from "./WhatIDo";
import Work from "./Work";
import TechStack from "./TechStack";
import ResumeChatbot from "./ResumeChatbot";
import setSplitText from "./utils/splitText";
import { setAllTimeline, setHeroTimeline } from "./utils/GsapScroll";

const MainContainer = () => {
  const [, setIsDesktopView] = useState<boolean>(window.innerWidth > 1024);

  useEffect(() => {
    const resizeHandler = () => {
      setSplitText();
      setIsDesktopView(window.innerWidth > 1024);
    };
    resizeHandler();
    window.addEventListener("resize", resizeHandler);

    const cleanupTimelines = () => {
      const heroCleanup = setHeroTimeline();
      const sectionsCleanup = setAllTimeline();
      return () => {
        heroCleanup();
        sectionsCleanup();
      };
    };
    const revertTimelines = cleanupTimelines();

    return () => {
      window.removeEventListener("resize", resizeHandler);
      revertTimelines();
    };
  }, []);

  return (
    <div className="container-main">
      <Cursor />
      <Navbar />
      <SocialIcons />
      <ResumeChatbot />
      <div id="smooth-wrapper">
        <div id="smooth-content">
          <div className="container-main">
            <Landing />
            <About />
            <WhatIDo />
            <Experience />
            <Career />
            <Work />
            <TechStack />
            <Contact />
          </div>
        </div>
      </div>
    </div>
  );
};

export default MainContainer;
