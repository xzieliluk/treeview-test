'use client';

import '@fortum/elemental-ui/FortumSans.css';
import { createGlobalStyle, css } from 'styled-components';

const styles = css`
  * {
    box-sizing: border-box;
  }

  body {
    background: ${({ theme }) => theme.colors.bodyBackground};
    font-family: FortumSans, arial, sans-serif;
    margin: 0;
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    font-smooth: antialiased;
    -webkit-font-smoothing: antialiased;
    text-rendering: optimizeLegibility;
  }
`;

export const GlobalStyles = createGlobalStyle`
    ${styles}
`;
