import React from "react";
import { motion } from "framer-motion";
import {
  Section,
  SectionText,
  SectionTitle,
} from "../../styles/GlobalComponents";
import Button from "../../styles/GlobalComponents/Button";
import { LeftSection } from "./HeroStyles";

const Hero = () => (
  <Section row nopadding>
    <LeftSection
      as={motion.div}
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1.2, ease: "easeOut" }}
    >
      <SectionTitle main center>
        👋 Hi, Visitor! Welcome To My Portfolio
      </SectionTitle>

      <SectionText>
        <i>
          <span className="italic text-indigo-600">
            — a space where creativity meets logic, turning code into real-world
            experiences.
          </span>
        </i>
        <br />
        <br />
        A Full-stack developer with a strong focus on backend systems.
        <br />I build robust APIs and high-performance server applications with{" "}
        <span className="font-semibold">
          Node.js, Laravel, Django,
        </span> and <span className="font-semibold">FastAPI.</span>
      </SectionText>

      <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
        <Button onClick={() => (window.location = "https://google.com")}>
          Learn More
        </Button>
      </motion.div>
    </LeftSection>
  </Section>
);

export default Hero;
