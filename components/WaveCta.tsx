import NextLink from 'next/link';
import styled from 'styled-components';
import Button from 'components/Button';
import ButtonGroup from 'components/ButtonGroup';
import Container from 'components/Container';
import SectionTitle from 'components/SectionTitle';
import { useNewsletterModalContext } from 'contexts/newsletter-modal.context';
import { media } from 'utils/media';
import OverTitle from './OverTitle';

export default function WaveCta() {
  const { setIsModalOpened } = useNewsletterModalContext();

  return (
    <>
      <CtaWrapper id="freeguide">
        <ContentWrapper>
          <OverTitle>Ready to Automate Your Success?</OverTitle>
          <Title>Download Our Free Guide to Getting Started with Coaching Business Automation</Title>
          <CustomButtonGroup>
            <Button onClick={() => setIsModalOpened(true)}>
              Download Now <span>&rarr;</span>
            </Button>
          </CustomButtonGroup>
        </ContentWrapper>
      </CtaWrapper>
    </>
  );
}

const CtaWrapper = styled.div`
  background: rgb(var(--textSecondary));
  margin-top: -1rem;
  padding: 5rem 0;
  display: flex;
  justify-content: center;

  ${media('<=tablet')} {
    padding: 5rem 2rem;
  }
`;

const ContentWrapper = styled(Container)`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  max-width: 1100px;
  padding: 0;

  & > *:first-child {
    color: rgb(var(--primary));
    margin-bottom: 3rem;
  }

  a {
    margin-top: 3rem;
  }
`;

const Title = styled(SectionTitle)`
  color: rgb(var(--text));
  margin-bottom: 2rem;
`;

const OutlinedButton = styled(Button)`
  border: 1px solid rgb(var(--textSecondary));
  color: rgb(var(--textSecondary));
`;

const CustomButtonGroup = styled(ButtonGroup)`
  justify-content: center;
`;
