import React from "react";
import { DiFirebase, DiReact, DiZend } from "react-icons/di";
import {
  Section,
  SectionDivider,
  SectionText,
  SectionTitle,
} from "../../styles/GlobalComponents";
import {
  List,
  ListContainer,
  ListItem,
  ListParagraph,
  ListTitle,
} from "./TechnologiesStyles";
import { DiNodejsSmall } from "react-icons/di";
import { SiSolidity } from "react-icons/si";
import { GiPadlock } from "react-icons/gi";

const Technologies = () => (
  <Section id="tech">
    <SectionDivider />
    <br />
    <br />
    <SectionTitle>Technologies</SectionTitle>
    <SectionText>
      I’ve worked with diverse technologies across different stages of the
      development process — from frontend interfaces to backend systems —
      allowing me to build complete, efficient, and scalable solutions.
    </SectionText>
    <List>
      <ListItem>
        <DiReact size="6rem" color="#61DBFB" />
        <ListContainer>
          <ListTitle>Front-End</ListTitle>
          <ListParagraph>
            Experience with <br />
            React.js
          </ListParagraph>
        </ListContainer>
      </ListItem>
      <ListItem>
        <DiNodejsSmall size="6rem" color="#83CD29" />
        <ListContainer>
          <ListTitle>Back-End</ListTitle>
          <ListParagraph>
            Experience with <br />
            Node.js, Laravel, Django, FastAPI and Databases
          </ListParagraph>
        </ListContainer>
      </ListItem>
      <ListItem>
        <SiSolidity size="5rem" color="#363636" />
        <ListContainer>
          <ListTitle>Web-3</ListTitle>
          <ListParagraph>
            Experience with <br />
            Solidity(SmartContracts)
          </ListParagraph>
        </ListContainer>
      </ListItem>
      <ListItem>
        <GiPadlock size="6rem" color="#f44336" />
        <ListContainer>
          <ListTitle>Web Application Security</ListTitle>
          <ListParagraph>
            Hands-on experience with <strong>Burp Suite</strong> for testing and
            securing web applications. Skilled in identifying and mitigating
            vulnerabilities such as <strong>SQL Injection</strong>,{" "}
            <strong>CSRF</strong>,<strong>XSS</strong>, and other common web
            security threats.
          </ListParagraph>
        </ListContainer>
      </ListItem>
    </List>
  </Section>
);

export default Technologies;
