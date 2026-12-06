import React from 'react';
import { useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { HeroImage } from '../components/HeroImage/HeroImage';
import { Text } from '../components/Text/Text';
import { Label } from '../components/Label/Label';
import { Button } from '../components/Button/Button';
import { basicInfo } from '../data/portfolioData';

const Container = styled.main`
  max-width: 960px;
  margin: 0 auto;
  padding: 2rem 1.5rem;
`;

const TagRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin: 1rem 0 1.5rem;
`;

const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 1rem;
  margin-top: 1.5rem;
`;

export const HomePage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <Container>
      <HeroImage title={basicInfo.name} subtitle={basicInfo.role} />
      <Text
        content={`${basicInfo.location} — ${basicInfo.bio}`}
        size="medium"
      />
      <TagRow>
        <Label text="React & TypeScript" />
        <Label text="Storybook" />
        <Label text="Docker" />
        <Label text="CI/CD" />
      </TagRow>
      <Actions>
        <Button text="View My Work" onClick={() => navigate('/work')} />
        <a href={basicInfo.github} target="_blank" rel="noreferrer">
          GitHub Profile
        </a>
        <a href={`mailto:${basicInfo.email}`}>{basicInfo.email}</a>
      </Actions>
    </Container>
  );
};

export default HomePage;
