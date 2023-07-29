import NextLink from 'next/link';
import React from 'react';
import styled from 'styled-components';
import AutofitGrid from 'components/AutofitGrid';
import BasicSection from 'components/BasicSection';
import Button from 'components/Button';
import Container from 'components/Container';
import OverTitle from 'components/OverTitle';
import SectionTitle from 'components/SectionTitle';
import { media } from 'utils/media';

const FEATURES = [
  {
    imageUrl: '/freedom.svg',
    title: 'Reclaim Your Freedom',
    description: (
      <p>
        Is manually tracking down leads from DMs and comments exhausting you? <br />I will help you elevate your online presence and
        multiply your leads, all while ensuring that you maintain control over your brand narrative. <br />
        With this shift, you can find more time for coaching, creating transformative experiences for your clients.
      </p>
    ),
    solution: `I Help you with ChatGPT to find content which helps you with time saving and setup Blog in website which helps in seo to get you more clients`,
  },
  {
    imageUrl: '/Email.svg',
    title: 'Serve More, Work Less',
    description: (
      <p>
        Are you stretched thin nurturing every single lead individually? <br /> I will help you create systems that nurture leads for you,
        automatically. These systems will not only save your time but also ensure that only the most suitable leads reach you. <br />
        This way, you can serve more clients without extending your work hours.
      </p>
    ),
    solution: `A website with email automation capabilities can help you capture leads and automate your follow-up process, allowing you to save time and focus on coaching.`,
  },
  {
    imageUrl: '/success.svg',
    title: 'Your Success, Amplified',
    description: (
      <p>
        Want to stand out in the crowded market and enjoy the journey more than ever? <br /> I will help you craft strategies that boost
        your conversion rates and make your success stand out. <br />
        By partnering with me, you gain more than just solutions - you gain the freedom and resources to unlock your true potential as a
        coach.
      </p>
    ),
    solution: ` A website with a scheduling tool can help you streamline the booking process and save time. By allowing clients to book coaching sessions directly through your website, you can eliminate the need for back-and-forth DMs`,
  },
];

export default function Features() {
  return (
    <FeaturesWrapper id="features">
      <ContentWrapper>
        <Content>
          <OverTitle>The Path to Your Dream Coaching Business</OverTitle>
          <SectionTitle>Empowering Your Coaching Journey</SectionTitle>
          <Description>
            With my partnership, you can regain control over your time and fully devote yourself to what you love most - coaching.
          </Description>
        </Content>
        <CustomAutofitGrid>
          {FEATURES.map((singleFeature, idx) => (
            <BasicSection key={singleFeature.title} imageUrl={singleFeature.imageUrl} title={singleFeature.title} overTitle="" secondary>
              {singleFeature.description}
            </BasicSection>
            // <BasicCard key={singleFeature.title} {...singleFeature} showSolution={showSolution} />
          ))}
        </CustomAutofitGrid>
        <ContentBottom>
          <SectionTitle>Are you ready to transform your coaching business?</SectionTitle>
        </ContentBottom>
        {/* <Description>What happens, when you get tired of spending hours each week on above tasks?</Description>
            <Description>What happens, to your freedom, for which you left your 9-5?</Description>
            <Description>So, Stop Being Traditional Coach, And Be A Advanced Digital Coach Instead</Description> */}
        <NextLink href="https://calendly.com/imkaransangoi/freewebsitecall" passHref>
          <Button>
            Book a Free Call Now <span>&rarr;</span>
          </Button>
        </NextLink>
      </ContentWrapper>
    </FeaturesWrapper>
  );
}

const CustomAutofitGrid = styled(AutofitGrid)`
  --autofit-grid-item-size: 100%;
  margin-top: 4rem;
  width: 100%;

  ${media('<=tablet')} {
    margin-top: 2rem;
    grid-gap: 0;
  }
`;

const FeaturesWrapper = styled(Container)`
  display: flex;
  align-items: center;
  flex-direction: column;
  justify-content: center;
  background-color: #1d3657;
  padding: 5rem 0;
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

  a {
    margin-top: 3rem;
  }
`;

const Content = styled.div`
  & > *:nth-child(2) {
    margin-top: 4rem;
  }
  text-align: center;
  color: white;
  & > *:first-child {
    color: rgb(var(--primary));
  }
`;

const ContentBottom = styled.div`
  text-align: center;
  color: white;
  margin-top: 4rem;
`;

const Description = styled.div`
  font-size: 2rem;
  color: rgba(var(--textSecondary), 0.8);
  margin-top: 5rem;
  text-align: center;

  a {
    color: rgb(var(--secondary));
  }
`;
