import { useContext } from 'react';
import { StyledHeader, StyledHeaderDivider, StyledHeaderTitle, StyledTitleWrapper } from './styledHeader';
import { ScrollContext } from '../../context/ScrollContext';

const Header = () => {
    const scroll = useContext(ScrollContext);

    return (
        <StyledHeader $scroll={scroll}>
            <StyledTitleWrapper>
                <StyledHeaderDivider $scroll={scroll} />
                <StyledHeaderTitle $scroll={scroll}>ШТУКА</StyledHeaderTitle>
            </StyledTitleWrapper>
        </StyledHeader>
    )
}
export default Header