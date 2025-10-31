import React from "react";

import {
  Section,
  SectionDivider,
  SectionTitle,
} from "../../styles/GlobalComponents";
import { Box, Boxes, BoxNum, BoxText } from "./AcomplishmentsStyles";

const data = [
  { number: 15, text: "Backend APIs Built with Node.js & Django" },
  { number: 10, text: "Full-Stack Applications Deployed" },
  { number: 5, text: "Databases Designed (MongoDB, PostgreSQL, MySQL)" },
  { number: 3, text: "Collaborative Projects & Internships Completed" },
];

const Acomplishments = () => (
  <Section>
    <SectionTitle style={{ textAlign: "center", width: "100%" }}>
      Personal Accomplishments
    </SectionTitle>
    <Boxes>
      {data.map((card, index) => (
        <Box key={index}>
          <BoxNum>{card.number}+</BoxNum>
          <BoxText>{card.text}</BoxText>
        </Box>
      ))}
    </Boxes>
  </Section>
);

export default Acomplishments;
