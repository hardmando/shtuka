import styled from 'styled-components';

interface ScrollProps {
    $scroll: number;
}

export const StyledHeader = styled.header<ScrollProps>`
    display: flex;
    justify-content: center;
    align-items: center;
    margin: 0;
    width: 100vw;
    background-color: #ffb230;
    height: ${({ $scroll }) => (screen.availHeight * 1000 - (($scroll)))}vw;
    position: fixed;
    top: 0;
    left: 0;
    z-index: 1000;
    transition: height 0.3s ease-in-out;
`

export const StyledTitleWrapper = styled.div`
    display: flex;
    flex-direction: column;
    width: fit-content;
    justify-content: center;
    align-items: center;
`

export const StyledHeaderTitle = styled.div<ScrollProps>`
    @font-face {
        font-family: 'Roboto Flex';
        src: url('../fonts/roboto-flex-fonts/fonts/variable/RobotoFlex[GRAD,XOPQ,XTRA,YOPQ,YTAS,YTDE,YTFI,YTLC,YTUC,opsz,slnt,wdth,wght].ttf');
    }
    font-variation-settings: "wght" 1000, "wdth" 151, "opsz" 144, "slnt" -10, "XTRA" 400, "XOPQ" 200, "YOPQ" 100, "YTUC" 100;   
    font-family: 'Roboto Flex';
    font-size: ${({ $scroll }) => (screen.height * 1000 - (($scroll)))}vw;
    width: 100vw;
    text-align: center;
    color: #000000;
    height: fit-content;
    padding: 0;
    transition: font-size 0.3s ease-in-out, margin-bottom 0.3s ease-in-out;
`
export const StyledHeaderDivider = styled.span<ScrollProps>`
    border-bottom: 2px solid #000000;
    width: 78%;
    margin-bottom: -8vw;   
    display: flex;
    justify-content: space-between;
    opacity: ${({ $scroll }) => (screen.height - ($scroll))};
    
    &:before {
        content: 'Lox Loxovich';
        font-family: Verdana, sans-serif;
        font-weight: lighter;
        opacity: ${({ $scroll }) => (screen.height - ($scroll))};
        transition: opacity 0.3s ease-in-out;
    }
    &:after {
        content: '@alxbrx | lox@icloud.com';
        font-family: Verdana, sans-serif;
        font-weight: lighter;
        opacity: ${({ $scroll }) => (screen.height - ($scroll))};
        transition: opacity 0.3s ease-in-out;
    }
`