import styled from "styled-components";

export const LeftSection = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  text-align: center;
  padding: 120px 20px;
  color: #f0f0f0;
  background: linear-gradient(135deg, #0a0a0f, #111827);
  border-radius: 16px;
  box-shadow: 0 4px 40px rgba(0, 0, 0, 0.4);

  @media (max-width: 768px) {
    padding: 80px 10px;
  }
`;
