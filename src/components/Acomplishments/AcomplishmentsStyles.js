import styled from "styled-components";

export const Boxes = styled.div`
  display: flex;
  justify-content: center;
  align-items: stretch;
  flex-wrap: wrap;
  gap: 20px;
  margin-top: 40px;
`;

export const Box = styled.div`
  background: linear-gradient(145deg, #0d1117, #161b22);
  border-radius: 12px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.4);
  padding: 20px;
  text-align: center;
  width: 220px;
  min-height: 150px;
  transition: all 0.3s ease;
  color: #fff;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  word-wrap: break-word;
  overflow-wrap: break-word;
  white-space: normal;

  &:hover {
    transform: translateY(-6px);
    box-shadow: 0 8px 25px rgba(0, 0, 0, 0.5);
  }

  @media (max-width: 600px) {
    width: 100%;
  }
`;

export const BoxNum = styled.h3`
  font-size: 2.2rem;
  font-weight: 700;
  color: #58a6ff;
  margin-bottom: 8px;
`;

export const BoxText = styled.p`
  font-size: 1rem;
  color: #c9d1d9;
  line-height: 1.4;
  word-wrap: break-word;
  overflow-wrap: break-word;
  text-align: center;
`;
