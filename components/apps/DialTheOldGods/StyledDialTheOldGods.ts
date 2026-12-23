import styled from "styled-components";

type StyledDialTheOldGodsProps = {
  $loaded: boolean;
};

const StyledDialTheOldGods = styled.div<StyledDialTheOldGodsProps>`
  background-color: #000;
  height: ${({ theme }) => `calc(100% - ${theme.sizes.titleBar.height}px)`};
  width: 100%;

  iframe {
    border: 0;
    display: block;
    opacity: ${({ $loaded }) => ($loaded ? "100%" : "0%")};
    transition: opacity 0.25s ease-in;
  }

  .loading {
    position: absolute;

    &::before {
      color: #fff;
      mix-blend-mode: normal;
    }
  }
`;

export default StyledDialTheOldGods;
