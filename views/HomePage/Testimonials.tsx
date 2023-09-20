import NextImage from 'next/image';
import React from 'react';
import styled from 'styled-components';
import { A11y, Autoplay, Navigation } from 'swiper';
import { Swiper, SwiperSlide } from 'swiper/react';
import Container from 'components/Container';
import OverTitle from 'components/OverTitle';
import SectionTitle from 'components/SectionTitle';
import { media } from 'utils/media';

const TESTIMONIALS = [
  {
    companyLogoUrl: '/testimonials/company-logo-1.svg',
    content: `AN EXTREMELY PROFESSIONAL, POLITE & EXPERIENCED CONSULTANT & DEVELOPER.`,
    body: `Karan is extremely professional in his way of working. He first took a complete brief of our requirements & problems, studied the same and then offered the options available & also guided us with the best possible one based on our priorities, urgency of delivery & budget. He has been really polite, patient & has explained everything is layman terms for me & my team to understand. No matter how many time I must have emailed/ messaged him with my really basic doubts. Also he really ensures to deliver the project taken up one step at a time instead of any false assurances & is also honest to what will be possible and what will not. If you are looking for creating something entirely new or just troubleshoot something in your website/ app/ coding - he is the best person to consult and guide. Thank you, always appreciate your honesty and services.`,
    author: {
      name: 'Saloni',
      title: 'Happy Invites Video Invitation',
      avatarUrl: '/testimonials/1.png',
    },
  },
  {
    companyLogoUrl: '/testimonials/company-logo-2.svg',
    content: `GREAT GUIDE TO BUILD ANY KIND OF WEBSITES.`,
    body: `Karan Sangoi is a great guide to build any kind of websites who supported me in my tough times. He is so knowledgeable, I got my site up and running in less than an hour through his support. Thank you so much.`,
    author: {
      name: 'Dhivya',
      title: 'Lime Fresh',
      avatarUrl: '/testimonials/2.jpeg',
    },
  },
  {
    companyLogoUrl: '/testimonials/company-logo-3.svg',
    content: `KARAN IS A ONE-STOP DESTINATION FOR ALL MY WEBSITE NEEDS.`,
    body: `Karan is a one-stop destination for me for all of my concerns related to website issues as well as graphic design. Want to have a website developed? You can find anyone. But if you want to have a critical thinker who would recommend what is right for you and give life to it, then Karan is the person you should reach. I'm happy with the support I am receiving from him and would reach him for all of my website and graphics-related projects.`,
    author: {
      name: 'Abinay Mandla',
      title: 'Abinay Mandla',
      avatarUrl: '/testimonials/3.jpeg',
    },
  },
];

export default function Testimonials() {
  return (
    <MainWrapper>
      <ContentWrapper>
        <OverTitle>Hear It From Those I've Empowered</OverTitle>
        <SectionTitle>Hear directly from ones who've transformed their businesses with our services.</SectionTitle>
        <TestimonialsWrapper>
          {/* Instead of swiper, we will use basic card in future when we have loads of testimonials */}
          <Swiper modules={[Navigation, Autoplay, A11y]} slidesPerView={1} autoplay={{ delay: 5000 }} centeredSlides navigation loop>
            {TESTIMONIALS.map((singleTestimonial, idx) => (
              <SwiperSlide key={idx}>
                <TestimonialCard>
                  <AuthorContainer>
                    <AuthorImageContainer>
                      <NextImage src={singleTestimonial.author.avatarUrl} alt={singleTestimonial.author.name} width={60} height={60} />
                    </AuthorImageContainer>
                    <AuthorContent>
                      <AuthorName>{singleTestimonial.author.name}</AuthorName>
                      <AuthorTitle>{singleTestimonial.author.title}</AuthorTitle>
                    </AuthorContent>
                  </AuthorContainer>
                  <Content>“{singleTestimonial.content}”</Content>
                  <Description>{singleTestimonial.body}</Description>
                </TestimonialCard>
              </SwiperSlide>
            ))}
          </Swiper>
        </TestimonialsWrapper>
        <DescriptionMe>
          Now that you've heard from some of the people I've had the pleasure of working with, it's time for you to know a bit more about
          the person behind these success stories. Allow me to introduce myself.
        </DescriptionMe>
        <OverTitle>About Me</OverTitle>
        <SectionTitle>Your Guide to Digital Coaching Success</SectionTitle>
        <AboutMeWrapper>
          <ImageContainer>
            <NextImage src="/testimonials/self.png" alt="test" width={420} height={650} objectFit="contain" />
          </ImageContainer>
          <DescriptionMe style={{ width: '50%', textAlign: 'left' }}>
            Hello! I'm Karan Sangoi, your trusted partner in digital coaching success. <br />
            <br />
            With over 5 years of experience crafting and testing high-conversion websites for business owners, I've gained a deep
            understanding of the challenges and obstacles that coaches face online. <br />
            <br />
            Despite the digital boom, I've observed how many coaches still get caught up in time-consuming administrative tasks, constantly
            clarifying their services instead of focusing on what truly matters: coaching and changing lives. <br />
            <br />
            And that's where I come in. As a Funnel Planner and a Kind Human, I'm here to help you unlock your true potential as a digital
            coach. <br />
            <br />
            Let's put the spotlight back on what matters most - your passion for coaching and your dedication to your clients' success.
            <br />
            <br />
            Together, we can simplify your business, multiply your leads, and elevate your online coaching journey.
            <br />
            <br />
            Ready to discover the magic of automation and embrace the freedom it brings? <br />{' '}
            <a href="https://calendly.com/imkaransangoi/freeconsultingcall">Let's start by saying hi!</a>
          </DescriptionMe>
        </AboutMeWrapper>
      </ContentWrapper>
    </MainWrapper>
  );
}

const MainWrapper = styled.div`
  background: rgb(var(--secondBackground));
  display: flex;
  flex-direction: column;
  align-items: center;
`;

const ContentWrapper = styled(Container)`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  max-width: 1100px;
  padding: 0;
  ${OverTitle} {
    margin-bottom: 4rem;
    color: rgb(var(--primary));
  }
`;

const TestimonialsWrapper = styled(Container)`
  position: relative;
  margin-top: 4rem;
  padding: 2rem;
  border-radius: 2rem;
  background-color: rgb(var(--text));
  .swiper-button-prev,
  .swiper-button-next {
    color: rgb(var(--secondary));

    ${media('<=phone')} {
      display: none;
    }
  }

  ${media('<=tablet')} {
    width: 90%;
  }

  .swiper-button-prev {
    color: rgb(var(--textSecondary));
    background-image: url("data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D'http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg'%20viewBox%3D'0%200%2027%2044'%3E%3Cpath%20d%3D'M0%2C22L22%2C0l2.1%2C2.1L4.2%2C22l19.9%2C19.9L22%2C44L0%2C22L0%2C22L0%2C22z'%20fill%3D'%23currentColor'%2F%3E%3C%2Fsvg%3E");
  }

  .swiper-button-next {
    color: rgb(var(--textSecondary));
    background-image: url("data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D'http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg'%20viewBox%3D'0%200%2027%2044'%3E%3Cpath%20d%3D'M27%2C22L27%2C22L5%2C44l-2.1-2.1L22.8%2C22L2.9%2C2.1L5%2C0L27%2C22L27%2C22z'%20fill%3D'%23currentColor'%2F%3E%3C%2Fsvg%3E");
  }
`;

const Description = styled.div`
  text-align: justify;
  font-size: 1.5rem;
  color: rgba(var(--textSecondary), 0.9);
  margin-top: 1rem !important;
  max-width: 70%;

  ${media('<=tablet')} {
    max-width: 100%;
  }
`;

const TestimonialCard = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;

  & > *:not(:first-child) {
    margin-top: 5rem;
  }

  ${media('<=phone')} {
    ${Description} {
      display: none;
    }
  }
`;

const Content = styled.blockquote`
  text-align: center;
  font-size: 2.2rem;
  font-weight: bold;
  font-style: italic;
  max-width: 70%;
  color: rgb(var(--primary));
  ${media('<=phone')} {
    max-width: 100%;
  }
`;

const DescriptionMe = styled.div`
  font-size: 2rem;
  margin: 10rem 0;
  text-align: center;
  width: 1100px;
  a {
    color: rgb(var(--text));
  }
  ${media('<=tablet')} {
    width: 100%;
    padding: 0 2rem;
  }
`;

const ImageContainer = styled.div`
  width: 50%;
  ${media('<=tablet')} {
    width: 100%;
    text-align: center;
  }
`;

const AboutMeWrapper = styled(Container)`
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0;

  ${media('<=tablet')} {
    flex-direction: column;
    width: 100%;
    & > ${DescriptionMe} {
      margin: 2rem 0;
    }
  }
  & > ${DescriptionMe} {
    width: 100% !important;
    margin: 5rem 0;
  }
`;

const AuthorContainer = styled.div`
  display: flex;
  align-items: center;
  color: rgba(var(--textSecondary), 0.9);
`;

const AuthorContent = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  font-size: 1.4rem;
`;

const AuthorTitle = styled.p`
  font-weight: bold;
`;

const AuthorName = styled.p`
  font-weight: normal;
`;

const AuthorImageContainer = styled.div`
  display: flex;
  border-radius: 10rem;
  margin-right: 1rem;
  overflow: hidden;
`;
