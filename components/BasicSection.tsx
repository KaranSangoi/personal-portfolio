import NextImage from 'next/image';
import React, { PropsWithChildren } from 'react';
import styled from 'styled-components';
import { media } from 'utils/media';
import Container from './Container';
import OverTitle from './OverTitle';
import RichText from './RichText';

export interface BasicSectionProps {
  imageUrl: string;
  title: string;
  overTitle: string;
  reversed?: boolean;
  secondary?: boolean;
}

export default function BasicSection({
  imageUrl,
  title,
  overTitle,
  reversed,
  children,
  secondary = false,
}: PropsWithChildren<BasicSectionProps>) {
  return (
    <BasicSectionWrapper reversed={reversed}>
      <ContentWrapper reversed={reversed} secondary={secondary}>
        <ImageContainer>
          <NextImage src={imageUrl} alt={title} width={400} height={350} objectFit="contain" />
        </ImageContainer>
        <ContentContainer>
          {overTitle && <CustomOverTitle>{overTitle}</CustomOverTitle>}
          <Title>{title}</Title>
          <RichText>{children}</RichText>
        </ContentContainer>
      </ContentWrapper>
    </BasicSectionWrapper>
  );
}

const Title = styled.h1`
  font-size: 4rem;
  font-weight: bold;
  line-height: 1.1;
  margin-bottom: 4rem;
  letter-spacing: -0.03em;
  color: rgb(var(--primary));

  ${media('<=tablet')} {
    font-size: 3.4rem;
    margin-bottom: 2rem;
  }
`;

const CustomOverTitle = styled(OverTitle)`
  margin-bottom: 2rem;
`;

const ImageContainer = styled.div`
  ${media('<=tablet')} {
    width: 35%;
  }
`;

const ContentContainer = styled.div`
  flex: 1;
  text-align: left;
`;
type Props = Pick<BasicSectionProps, 'reversed' | 'secondary'>;
const ContentWrapper = styled(Container)`
  display: flex;
  justify-content: center;
  align-items: center;
  max-width: 1100px;
  padding: 0;
  flex-direction: ${(p: Props) => (p.reversed ? 'row-reverse' : 'row')};
  padding: 0 5rem;
  margin: 3rem 0;
  background-color: ${(p: Props) => (p.secondary ? '#e9e9e9' : '#1d3657')};
  border-radius: 20px;
  color: ${(p: Props) => (p.secondary ? 'rgb(var(--text))' : 'rgb(var(--textSecondary))')};

  ${media('<=tablet')} {
    flex-direction: column;
    padding: 3rem;

    ${ImageContainer} {
      margin: 0 0 0 0 !important;
    }
  }
`;

const BasicSectionWrapper = styled(Container)`
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0;
  flex-direction: ${(p: Props) => (p.reversed ? 'row-reverse' : 'row')};

  ${ImageContainer} {
    margin: ${(p: Props) => (p.reversed ? '2rem 0 2rem 5rem' : '2rem 5rem 2rem 0')};
  }
`;
