import NextLink from 'next/link';
import { FacebookIcon, LinkedinIcon, TwitterIcon, InstapaperIcon } from 'react-share';
import { SocialIcon } from 'react-social-icons';
import styled from 'styled-components';
import Container from 'components/Container';
import { media } from 'utils/media';

type SingleFooterListItem = { title: string; href: string };
type FooterListItems = SingleFooterListItem[];
type SingleFooterList = { title: string; items: FooterListItems };
type FooterItems = SingleFooterList[];

const footerItems: FooterItems = [
  {
    title: 'Important Links',
    items: [
      { title: 'Privacy Policy', href: '/privacy-policy' },
      { title: 'Cookies Policy', href: '/cookies-policy' },
      { title: 'Features', href: '/features' },
    ],
  },
  // {
  //   title: 'Product',
  //   items: [

  //     { title: 'Something', href: '/something' },
  //     { title: 'Something else', href: '/something-else' },
  //     { title: 'And something else', href: '/and-something-else' },
  //   ],
  // },
  {
    title: 'Knowledge',
    items: [
      { title: 'Blog', href: '/blog' },
      { title: 'Contact', href: '/contact' },
      // { title: 'FAQ', href: '/faq' },
      //{ title: 'Help Center', href: '/help-center' },
    ],
  },
  // {
  //   title: 'Something',
  //   items: [
  //     { title: 'Features2', href: '/features2' },
  //     { title: 'Something2', href: '/something2' },
  //     { title: 'Something else2', href: '/something-else2' },
  //     { title: 'And something else2', href: '/and-something-else2' },
  //   ],
  // },
];

export default function Footer() {
  return (
    <FooterWrapper>
      <ContentWrapper>
        <ListContainer>
          {footerItems.map((singleItem) => (
            <FooterList key={singleItem.title} {...singleItem} />
          ))}
        </ListContainer>
        <BottomBar>
          <ShareBar>
            <SocialIcon url="https://www.instagram.com/imkaransangoi/" />
            <SocialIcon url="https://www.facebook.com/imkaransangoi/" />
            <SocialIcon url="https://www.linkedin.com/in/imkaransangoi/" />
            <SocialIcon url="https://twitter.com/imkaransangoi" />
          </ShareBar>
          <Copyright>&copy; Copyright 2023 Karan Sangoi. All rights reserved.</Copyright>
        </BottomBar>
      </ContentWrapper>
    </FooterWrapper>
  );
}

function FooterList({ title, items }: SingleFooterList) {
  return (
    <ListWrapper>
      <ListHeader>{title}</ListHeader>
      {items.map((singleItem) => (
        <ListItem key={singleItem.href} {...singleItem} />
      ))}
    </ListWrapper>
  );
}

function ListItem({ title, href }: SingleFooterListItem) {
  return (
    <ListItemWrapper>
      <NextLink href={href} passHref>
        <a>{title}</a>
      </NextLink>
    </ListItemWrapper>
  );
}

const FooterWrapper = styled.div`
  padding-top: 10rem;
  padding-bottom: 4rem;
  background: rgb(var(--text));
  color: rgb(var(--textSecondary));
  display: flex;
  justify-content: center;
  ${media('<=tablet')} {
    padding: 5rem 2rem;
  }
`;

const ContentWrapper = styled(Container)`
  display: flex;
  justify-content: space-between;
  align-items: center;
  max-width: 1100px;
  padding: 0;
  flex-direction: row;

  ${media('<=phone')} {
    flex-direction: column;
  }

  a {
    margin-top: 1rem;
  }
`;

const ListContainer = styled.div`
  display: flex;
  flex-direction: row;
  flex-wrap: wrap;
  justify-content: center;
`;

const ListHeader = styled.p`
  font-weight: bold;
  font-size: 2.25rem;
  margin-bottom: 2.5rem;
`;

const ListWrapper = styled.div`
  display: flex;
  flex-direction: column;
  margin-bottom: 5rem;
  margin-right: 5rem;

  & > *:not(:first-child) {
    margin-top: 1rem;
  }

  ${media('<=tablet')} {
    margin-right: 1.5rem;
  }

  ${media('<=phone')} {
    margin-right: 1.5rem;
  }
`;

const ListItemWrapper = styled.p`
  font-size: 1.6rem;

  a {
    text-decoration: none;
    color: rgba(var(--textSecondary), 0.75);
  }
`;

const ShareBar = styled.div`
  & > *:not(:first-child) {
    margin-left: 1rem;
  }
`;

const Copyright = styled.p`
  font-size: 1.5rem;
  margin-top: 1.5rem;
`;

const BottomBar = styled.div`
  height: 50%;
  display: flex;
  justify-content: space-between;
  flex-direction: column;

  ${media('<=tablet')} {
    flex-direction: column;
  }
`;
