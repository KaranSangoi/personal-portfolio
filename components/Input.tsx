import styled from 'styled-components';
import { media } from 'utils/media';

const Input = styled.input`
  border: 1px solid rgb(var(--inputBackground));
  background: rgb(var(--inputBackground));
  border-radius: 0.6rem;
  font-size: 1.6rem;
  padding: 1.8rem;
  box-shadow: var(--shadow-md);
  /* color: rgb(var(--textSecondary)); */

  &:focus {
    outline: none;
    box-shadow: var(--shadow-lg);
  }
  ${media('<=tablet')} {
    width: 100%;
  }
`;

export default Input;
