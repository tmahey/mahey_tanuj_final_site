import React from 'react';
import styled from 'styled-components';
import { Card } from '../components/Card/Card';
import { Label } from '../components/Label/Label';
import { Text } from '../components/Text/Text';
import { skillGroups } from '../data/portfolioData';

const Container = styled.main`
  max-width: 960px;
  margin: 0 auto;
  padding: 2rem 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`;

const SkillList = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.6rem;
  margin-top: 0.75rem;
`;

export const SkillsPage: React.FC = () => (
  <Container>
    <Text content="Technical Skills" size="large" />
    {skillGroups.map((group) => (
      <div key={group.category}>
        <Card title={group.category} content={group.description} />
        <SkillList>
          {group.items.map((skill) => (
            <Label key={skill} text={skill} />
          ))}
        </SkillList>
      </div>
    ))}
  </Container>
);

export default SkillsPage;
