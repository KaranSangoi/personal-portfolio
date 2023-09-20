import NextLink from 'next/link';
import styled from 'styled-components';
import Button from 'components/Button';
import ButtonGroup from 'components/ButtonGroup';
import Container from 'components/Container';
import { useNewsletterModalContext } from 'contexts/newsletter-modal.context';
import { media } from 'utils/media';

export default function Hero() {
  const { setIsModalOpened } = useNewsletterModalContext();

  return (
    <HeroWrapper>
      <Contents>
        <Heading>
          Hey Coaches, <br /> Ready to 2X Your Impact?
        </Heading>
        <Description>
          I help coaches like you maximize your time, serve more clients, and grow your influence without the stress.
        </Description>
        <CustomButtonGroup>
          <Button href="https://calendly.com/imkaransangoi/freeconsultingcall">
            Yes, I want to 2X my Coaching Impact! <span>&rarr;</span>
          </Button>
          <br />
          <NextLink href="#readalong" passHref>
            <Button transparent style={{ color: '#fff' }}>
              Or, First I want to know more <span>&rarr;</span>
            </Button>
          </NextLink>
        </CustomButtonGroup>
      </Contents>
    </HeroWrapper>
  );
}

const HeroWrapper = styled(Container)`
  display: flex;
  justify-content: center;

  ${media('<=desktop')} {
    padding-top: 1rem;
    flex-direction: column;
    align-items: center;
  }
`;

const Contents = styled.div`
  flex: 1;
  max-width: 120rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 10rem;
  color: rgb(var(--textSecondary));

  ${media('<=desktop')} {
    max-width: 100%;
  }
  ${media('<=tablet')} {
    padding: 3rem;
  }
`;

const CustomButtonGroup = styled(ButtonGroup)`
  margin-top: 4rem;
  flex-direction: column;
`;

const Description = styled.p`
  font-size: 2.5rem;
  line-height: 1.6;
  text-align: center;
  max-width: 70rem;

  ${media('<=tablet')} {
    font-size: 1.8rem;
  }
`;

const Heading = styled.h1`
  font-size: 7.2rem;
  font-weight: bold;
  line-height: 1.1;
  margin-bottom: 4rem;
  letter-spacing: -0.03em;
  text-align: center;

  ${media('<=tablet')} {
    font-size: 4.6rem;
    margin-bottom: 2rem;
  }
`;
