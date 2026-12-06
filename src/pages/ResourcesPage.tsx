import React from 'react';
import styled from 'styled-components';
import { Card } from '../components/Card/Card';
import { Img } from '../components/Img/Img';
import { Button } from '../components/Button/Button';
import { Text } from '../components/Text/Text';
import { resourceItems } from '../data/portfolioData';

const Container = styled.main`
  max-width: 960px;
  margin: 0 auto;
  padding: 2rem 1.5rem;
`;

const ResourceRow = styled.article`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 1.25rem;
  padding: 1rem 0;
  border-bottom: 1px solid #e5e7eb;
`;

const ContentWrap = styled.div`
  flex: 1;
  min-width: 240px;
`;

export const ResourcesPage: React.FC = () => (
  <Container>
    <Text content="Learning Resources" size="large" />
    {resourceItems.map((res) => (
      <ResourceRow key={res.id}>
        <Img src={res.icon} alt={res.title} width="72px" height="72px" />
        <ContentWrap>
          <Card title={res.title} content={res.summary} />
        </ContentWrap>
        <Button
          text="Visit Resource"
          onClick={() => window.open(res.link, '_blank', 'noopener,noreferrer')}
        />
      </ResourceRow>
    ))}
  </Container>
);

export default ResourcesPage;
