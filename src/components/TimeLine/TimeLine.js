import React, { useState, useRef, useEffect } from "react";
import {
  CarouselButton,
  CarouselButtonDot,
  CarouselButtons,
  CarouselContainer,
  CarouselItem,
  CarouselItemImg,
  CarouselItemText,
  CarouselItemTitle,
  CarouselMobileScrollNode,
} from "./TimeLineStyles";

import {
  Section,
  SectionDivider,
  SectionText,
  SectionTitle,
} from "../../styles/GlobalComponents";
import { TimeLineData } from "../../constants/constants";
import styled from "styled-components";

const TOTAL_CAROUSEL_COUNT = TimeLineData.length;

// “See More” Button Style
const SeeMoreButton = styled.button`
  background: none;
  border: none;
  color: #00aaff;
  font-weight: bold;
  cursor: pointer;
  transition: 0.3s;
  margin-top: 8px;

  &:hover {
    color: #66ccff;
  }
`;

const Timeline = () => {
  const [activeItem, setActiveItem] = useState(0);
  const [expandedIndex, setExpandedIndex] = useState(null);
  const carouselRef = useRef();

  const scroll = (node, left) => {
    return node.scrollTo({ left, behavior: "smooth" });
  };

  const handleClick = (e, i) => {
    e.preventDefault();
    if (carouselRef.current) {
      const scrollLeft = Math.floor(
        carouselRef.current.scrollWidth * 0.7 * (i / TimeLineData.length)
      );
      scroll(carouselRef.current, scrollLeft);
    }
  };

  const handleScroll = () => {
    if (carouselRef.current) {
      const index = Math.round(
        (carouselRef.current.scrollLeft /
          (carouselRef.current.scrollWidth * 0.7)) *
          TimeLineData.length
      );
      setActiveItem(index);
    }
  };

  useEffect(() => {
    const handleResize = () => {
      scroll(carouselRef.current, 0);
    };
    window.addEventListener("resize", handleResize);
  }, []);

  const toggleExpand = (index) => {
    setExpandedIndex(expandedIndex === index ? null : index);
  };

  return (
    <Section id="about">
      <SectionTitle style={{ textAlign: "center", width: "100%" }}>
        About Me
      </SectionTitle>
      <SectionText
        style={{
          textAlign: "center",
          maxWidth: "900px",
          margin: "0 auto",
          width: "90%",
          lineHeight: "1.8",
        }}
      >
        I’m a passionate software developer with experience building dynamic and
        responsive web applications using{" "}
        <strong>React, Node.js, Django, and FastAPI</strong>.<br />
        My journey started with <strong>HTML & CSS</strong> and progressed into
        full-stack development, mastering JavaScript and exploring{" "}
        <strong>Web3 technologies</strong> like Solidity and Smart Contracts.
      </SectionText>

      {/* ✅ FIX: Correct component name capitalization */}
      <CarouselContainer ref={carouselRef} onScroll={handleScroll}>
        <>
          {TimeLineData.map((item, index) => (
            <CarouselMobileScrollNode
              key={index}
              final={index === TOTAL_CAROUSEL_COUNT - 1}
            >
              <CarouselItem
                index={index}
                id={`carousel__item-${index}`}
                active={activeItem}
                onClick={(e) => handleClick(e, index)}
              >
                <CarouselItemTitle>
                  {item.year}
                  <CarouselItemImg
                    width="208"
                    height="6"
                    viewBox="0 0 208 6"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="M2.5 5.5C3.88071 5.5 5 4.38071 5 3V3C5 1.61929 3.88071 0.5 2.5 0.5C1.11929 0.5 0 1.61929 0 3V3C0 4.38071 1.11929 5.5 2.5 5.5Z"
                      fill="url(#paint0_linear)"
                      fillOpacity="0.33"
                    />
                    <defs>
                      <linearGradient
                        id="paint0_linear"
                        x1="0"
                        y1="0.5"
                        x2="208"
                        y2="0.500295"
                        gradientUnits="userSpaceOnUse"
                      >
                        <stop stopColor="white" />
                        <stop
                          offset="0.79478"
                          stopColor="white"
                          stopOpacity="0"
                        />
                      </linearGradient>
                    </defs>
                  </CarouselItemImg>
                </CarouselItemTitle>

                {/* ✅ “See more” logic */}
                <CarouselItemText>
                  {expandedIndex === index
                    ? item.text
                    : `${item.text.substring(0, 100)}...`}
                </CarouselItemText>

                {item.text.length > 100 && (
                  <SeeMoreButton onClick={() => toggleExpand(index)}>
                    {expandedIndex === index ? "See less" : "See more"}
                  </SeeMoreButton>
                )}
              </CarouselItem>
            </CarouselMobileScrollNode>
          ))}
        </>
      </CarouselContainer>

      <CarouselButtons>
        {TimeLineData.map((item, index) => (
          <CarouselButton
            key={index}
            index={index}
            active={activeItem}
            onClick={(e) => handleClick(e, index)}
            type="button"
          >
            <CarouselButtonDot active={activeItem} />
          </CarouselButton>
        ))}
      </CarouselButtons>
    </Section>
  );
};

export default Timeline;
