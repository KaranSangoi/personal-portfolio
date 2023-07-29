import { useEffect, useState } from 'react';
import NextLink from 'next/link';
import Button from 'components/Button';
import styled from 'styled-components';
import { A11y } from 'swiper';
import { Swiper, SwiperSlide } from 'swiper/react';
import ArticleCard from 'components/ArticleCard';
import Container from 'components/Container';
import OverTitle from 'components/OverTitle';
import SectionTitle from 'components/SectionTitle';
import { useResizeObserver } from 'hooks/useResizeObserver';
import { SingleArticle } from 'types';
import { media } from 'utils/media';

interface ScrollableBlogPostsProps {
  posts: SingleArticle[];
}

export default function ScrollableBlogPosts({ posts }: ScrollableBlogPostsProps) {
  const [hasMounted, setHasMounted] = useState(false);
  const { ref, width = 1 } = useResizeObserver<HTMLDivElement>();

  const oneItemWidth = 340;
  const noOfItems = width / oneItemWidth;

  useEffect(() => {
    setHasMounted(true);
  }, []);

  return (
    <Section>
      <ContentWrapper>
        <Container>
          <Content>
            <OverTitle>Embrace the Digital Leap</OverTitle>
            <SectionTitle>Explore How Technology and Automation Can Transform Your Online Business</SectionTitle>
          </Content>
        </Container>

        <SwiperContainer ref={ref}>
          {hasMounted && (
            <Swiper modules={[A11y]} slidesPerView={noOfItems} spaceBetween={12} loop>
              {posts.map((singlePost, idx) => (
                <SwiperSlide key={singlePost.meta.title}>
                  <ArticleCard
                    title={singlePost.meta.title}
                    description={singlePost.meta.description}
                    imageUrl={singlePost.meta.imageUrl}
                    slug={singlePost.slug}
                  />
                </SwiperSlide>
              ))}
            </Swiper>
          )}
        </SwiperContainer>
        <NextLink href="/blog" passHref>
          <Button transparent style={{ color: '#FFF' }}>
            Read More Blogs <span>&rarr;</span>
          </Button>
        </NextLink>
      </ContentWrapper>
    </Section>
  );
}

const Content = styled.div`
  position: relative;

  display: flex;
  flex-direction: column;
  align-items: center;

  & > *:last-child {
    margin-top: 5rem;
    color: rgb(var(--textSecondary));
  }
  & > *:first-child {
    color: rgb(var(--primary));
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

const Section = styled.section`
  display: flex;
  flex-direction: column;
  align-items: center;
  & > *:not(:first-child) {
    margin-top: 5rem;
  }
  background-color: #1d3657;
`;

const SwiperContainer = styled(Container)`
  max-width: 250em;
  height: 46rem;
  margin-bottom: 2rem;
  ${media('<=largeDesktop')} {
    max-width: 100%;
    padding: 0;
  }
`;
