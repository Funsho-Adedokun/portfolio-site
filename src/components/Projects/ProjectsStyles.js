import styled from "styled-components";

export const GridContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(400px, 1fr));
  gap: 4rem;
  padding: 3rem 2rem;
  position: relative;
  overflow: visible;

  @media (max-width: 768px) {
    grid-template-columns: 1fr; /* Force single column on tablets/phones */
    gap: 3rem;
    padding: 2rem 1rem;
  }
`;

export const BlogCard = styled.div`
  position: relative;
  border-radius: 10px;
  box-shadow: 3px 3px 20px rgba(80, 78, 78, 0.5);
  text-align: center;
  background: #1a1a1a;
  transition: transform 0.3s ease, z-index 0.3s ease;
  overflow: visible;
  z-index: 0;
  max-width: 400px;
  margin: 0 auto;

  &:hover {
    z-index: 10;
    transform: scale(1.03);
  }

  @media ${(props) => props.theme.breakpoints.sm} {
    max-width: 100%;
  }
`;

export const ImgContainer = styled.div`
  position: relative;
  width: 100%;
  height: 250px;
  overflow: hidden;
  border-radius: 10px;

  @media ${(props) => props.theme.breakpoints.sm} {
    height: 200px;
  }
`;

export const Img = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.4s ease, box-shadow 0.4s ease;

  ${BlogCard}:hover & {
    transform: scale(1.2) translateY(-10px);
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.7);
  }
`;

export const TitleContent = styled.div`
  text-align: center;
  z-index: 20;
  width: 100%;
`;

export const HeaderThree = styled.h3`
  font-weight: 500;
  letter-spacing: 2px;
  color: #9cc9e3;
  padding: 0.5rem 0;
  font-size: ${(props) => (props.title ? "3rem" : "2rem")};
`;

export const Hr = styled.hr`
  width: 50px;
  height: 3px;
  margin: 20px auto;
  border: 0;
  background: #d0bb57;
`;

export const Intro = styled.div`
  width: 170px;
  margin: 0 auto;
  color: #dce3e7;
  font-family: "Droid Serif", serif;
  font-size: 13px;
  font-style: italic;
  line-height: 18px;
`;

export const CardInfo = styled.p`
  width: 100%;
  padding: 0 50px;
  color: #e4e6e7;
  font-style: 2rem;
  line-height: 24px;
  text-align: justify;

  @media ${(props) => props.theme.breakpoints.sm} {
    padding: 0.5rem;
    font-size: 1.2rem;
  }
`;

export const UtilityList = styled.ul`
  list-style-type: none;
  padding: 0;
  display: flex;
  justify-content: space-around;
  margin: 2.5rem 0;
`;

export const ExternalLinks = styled.a`
  color: #d4c0c0;
  font-size: 1.6rem;
  padding: 1rem 1.5rem;
  background: #6b3030;
  border-radius: 15px;
  transition: 0.5s;
  &:hover {
    background: #801414;
  }
`;

export const TagList = styled.ul`
  display: flex;
  flex-wrap: wrap; /* allows tags to move to the next line */
  justify-content: center;
  gap: 0.75rem; /* consistent spacing between tags */
  padding: 1.5rem 1rem 0 1rem;
  margin: 0;
  list-style: none;
`;

export const Tag = styled.li`
  background: rgba(255, 255, 255, 0.08);
  color: #d8bfbf;
  font-size: 1.2rem;
  padding: 0.4rem 0.9rem;
  border-radius: 20px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  transition: all 0.3s ease;

  &:hover {
    background: rgba(255, 255, 255, 0.15);
    transform: translateY(-2px);
  }
`;
