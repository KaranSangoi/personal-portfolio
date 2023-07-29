import { InferGetStaticPropsType } from 'next';
import Head from 'next/head';
import styled from 'styled-components';
import BasicSection from 'components/BasicSection';
import Container from 'components/Container';
import Link from 'components/Link';
import OverTitle from 'components/OverTitle';
import SectionTitle from 'components/SectionTitle';
import { EnvVars } from 'env';
import { media } from 'utils/media';
import { getAllPosts } from 'utils/postsFetcher';
import Cta from 'views/HomePage/Cta';
import Features from 'views/HomePage/Features';
import FeaturesGallery from 'views/HomePage/FeaturesGallery';
import Hero from 'views/HomePage/Hero';
import Partners from 'views/HomePage/Partners';
import ScrollableBlogPosts from 'views/HomePage/ScrollableBlogPosts';
import Testimonials from 'views/HomePage/Testimonials';

export default function Homepage({ posts }: InferGetStaticPropsType<typeof getStaticProps>) {
  return (
    <>
      <Head>
        <title>{EnvVars.SITE_NAME}</title>
        <meta
          name="description"
          content="Tempor nostrud velit fugiat nostrud duis incididunt Lorem deserunt est tempor aute dolor ad elit."
        />
      </Head>
      <HomepageWrapper>
        <DarkerBackgroundContainer>
          <Hero />
        </DarkerBackgroundContainer>
        {/* <Partners />
          <FeaturesGallery /> */}
        <WhiteBackgroundContainer>
          <ProbWrapper id="readalong">
            <Content>
              <OverTitle>You Deserve More Than Just Hard Work</OverTitle>
              <SectionTitle>Are You Truly Leveraging Your Coaching Skills?</SectionTitle>
              <Description>
                Coaching is your passion, and you're great at it. But is your business as successful as it could be? <br /> Does this sound
                familiar?
              </Description>
              <BasicSection imageUrl="/stress.svg" title="You're clocking in long hours but are you truly productive?" overTitle="">
                <p>
                  Each day, you're investing hours responding to direct messages, following up, and waiting for responses. It's overwhelming
                  and takes away time that you could be using for coaching.
                </p>
              </BasicSection>
              <BasicSection imageUrl="/more_clients.svg" title="You're getting clients, but could there be more?" overTitle="" reversed>
                <p>
                  You're gaining clients, but are they the right ones? Could you be achieving higher conversion rates and, in turn, helping
                  more people transform their lives?
                </p>
              </BasicSection>
              <BasicSection imageUrl="/dyk_conv_rates.svg" title="Do you know your conversion rates?" overTitle="">
                <p>
                  Are you aware of the number of potential clients that are converted into actual ones? Knowing this could be the key to
                  unlocking your true potential and driving your coaching business forward.
                </p>
              </BasicSection>
              <BasicSection imageUrl="/Work life balance.svg" title="You're losing sight of work-life balance." overTitle="" reversed>
                <p>
                  With most of your time spent on administrative tasks, marketing, and managing your business, finding a balance with your
                  personal life is getting increasingly challenging.
                </p>
              </BasicSection>
              <SectionTitle>We understand.</SectionTitle>
              <Description>
                You entered the coaching profession to make a difference in people's lives, not to be overwhelmed by administrative tasks.
                It's time to realize your true potential, drive your coaching business to greater heights, and achieve the work-life balance
                you've always desired.
              </Description>
            </Content>
          </ProbWrapper>
          <ProbWrapper>
            <Content>
              <OverTitle>Unlock Your True Potential</OverTitle>
              <SectionTitle>Build a Coaching Business You Dream Of!</SectionTitle>
              <Description>
                What if you could have more time to focus on what truly matters - coaching and helping people transform their lives? Imagine
                if you didn't have to worry about the time-consuming task of manually following up with every single lead or constantly
                checking your direct messages, emails, or comments for new inquiries.
                <br />
                <br />
                Imagine this -
              </Description>
              <BasicSection
                imageUrl="/Online consulting.svg"
                title="You have the freedom to focus on coaching, not administrative tasks"
                overTitle=""
              >
                <p>
                  The countless hours you spent checking and replying to DMs? Now, you're spending them on what you love - coaching and
                  changing lives.
                </p>
              </BasicSection>
              <BasicSection imageUrl="/more_leads.svg" title="You're serving more clients without working more hours" overTitle="" reversed>
                <p>
                  No more wasting time with leads that aren't a fit. Your automated system filters and nurtures only the ones who resonate
                  with your coaching.
                </p>
              </BasicSection>
              <BasicSection imageUrl="/soaring.svg" title="Your success doesn't go unnoticed" overTitle="">
                <p>Your conversion rates are soaring, your clients are thrilled, and you're standing out in the coaching market.</p>
              </BasicSection>
              <BasicSection imageUrl="/dream.svg" title="Achieve Your Dream Success Level" overTitle="" reversed>
                <p>
                  Think about operating from a place of calm, devoid of administrative chaos. You're not just delivering your best, but
                  you're also enjoying the journey more than ever.
                </p>
              </BasicSection>
              <SectionTitle>This is not just a dream. </SectionTitle>
              <Description>
                This is the successful coaching business you deserve. Let's unlock this potential together. Ready to step into a future
                where your coaching business operates like a well-oiled machine? Keep reading to find out how.
              </Description>
            </Content>
          </ProbWrapper>
          {/* <ul>
              <li>Professional point 1</li>
              <li>Professional remark 2</li>
              <li>Professional feature 3</li>
            </ul>
          </BasicSection> */}
        </WhiteBackgroundContainer>
        <DarkerBackgroundContainer>
          {/* <Cta /> */}
          <Features />
          <Testimonials />
          <ScrollableBlogPosts posts={posts} />
        </DarkerBackgroundContainer>
      </HomepageWrapper>
    </>
  );
}

const HomepageWrapper = styled.div`
  & > :last-child {
    margin-bottom: 0rem;
  }
`;

const DarkerBackgroundContainer = styled.div`
  background: rgb(var(--background));

  & > *:not(:first-child) {
    padding-top: 5rem;
    padding-bottom: 5rem;
  }
`;

const WhiteBackgroundContainer = styled.div`
  background: rgb(var(--secondBackground));

  & > :last-child {
    padding-bottom: 15rem;
  }

  & > *:not(:first-child) {
    padding-top: 5rem;
    padding-bottom: 5rem;
  }
`;

const Description = styled.div`
  font-size: 2rem;
  margin: 5rem 0;
  text-align: center;
  width: 1100px;
  a {
    color: rgb(var(--secondary));
  }
  ${media('<=tablet')} {
    width: 100%;
    margin: 2rem;
  }
`;

const Content = styled.div`
  width: 1100px;
  display: flex;
  flex-direction: column;
  align-items: center;
  & > *:nth-child(2),
  *:nth-child(8) {
    margin-top: 4rem;
  }
  text-align: center;
  & > *:first-child {
    color: rgb(var(--primary));
  }

  ${media('<=tablet')} {
    width: 100%;
  }
`;

const ProbWrapper = styled(Container)`
  display: flex;
  justify-content: center;
  padding-top: 5rem;
  padding-bottom: 5rem;

  ${media('<=tablet')} {
    padding: 2rem !important;
    flex-direction: column;
    align-items: center;
  }
`;

export async function getStaticProps() {
  return {
    props: {
      posts: await getAllPosts(),
    },
  };
}
