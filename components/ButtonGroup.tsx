import styled from 'styled-components';
import { media } from 'utils/media';

const ButtonGroup = styled.div`
  display: flex;
  flex-wrap: wrap;

  ${media('<=tablet')} {
    & > * {
      width: 100%;
    }

    & > *:not(:last-child) {
      margin-bottom: 2rem;
      margin-right: 0rem;
    }
  }
`;

export default ButtonGroup;
