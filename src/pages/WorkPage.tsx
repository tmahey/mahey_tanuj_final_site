import React, { useState } from 'react';
import styled from 'styled-components';
import { Dropdown } from '../components/Dropdown/Dropdown';
import { Card } from '../components/Card/Card';
import { Img } from '../components/Img/Img';
import { Label } from '../components/Label/Label';
import { Button } from '../components/Button/Button';
import { Text } from '../components/Text/Text';
import { workItems } from '../data/portfolioData';

const Container = styled.main`
  max-width: 1040px;
  margin: 0 auto;
  padding: 2rem 1.5rem;
`;

const FilterBar = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  margin: 1rem 0 2rem;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(290px, 1fr));
  gap: 1.5rem;
`;

const ProjectWrapper = styled.article`
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  padding: 1rem;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
`;

const TechList = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
`;

export const WorkPage: React.FC = () => {
  const [selectedCourse, setSelectedCourse] = useState<string>('ALL');

  const courseOptions = [
    { value: 'ALL', label: 'All Courses' },
    { value: 'WEBD-1009', label: 'WEBD-1009 (Web Dev 1)' },
    { value: 'WEBD-2011 / WEBD-2012', label: 'WEBD-2011 / 2012 (Design)' },
    { value: 'WEBD-2013', label: 'WEBD-2013 (Web Dev 2)' },
    { value: 'WEBD-3012', label: 'WEBD-3012 (Build & Testing)' },
  ];

  const filtered =
    selectedCourse === 'ALL'
      ? workItems
      : workItems.filter((item) => item.course === selectedCourse);

  return (
    <Container>
      <Text content="Coursework & Projects" size="large" />
      <FilterBar>
        <Label text="Filter by Course:" htmlFor="course-filter" />
        <Dropdown
          options={courseOptions}
          selectedValue={selectedCourse}
          onChange={(val) => setSelectedCourse(val)}
        />
      </FilterBar>

      <Grid>
        {filtered.map((item) => (
          <ProjectWrapper key={item.id}>
            <Img
              src={item.image}
              alt={item.title}
              width="100%"
              height="180px"
            />
            <Card
              title={`${item.course}: ${item.title}`}
              content={item.description}
            />
            <TechList>
              {item.techList.map((tech) => (
                <Label key={tech} text={tech} />
              ))}
            </TechList>
            <Button
              text="Open Project"
              onClick={() =>
                window.open(item.link, '_blank', 'noopener,noreferrer')
              }
            />
          </ProjectWrapper>
        ))}
      </Grid>
    </Container>
  );
};

export default WorkPage;
