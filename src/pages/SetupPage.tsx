import React from 'react';
import styled from 'styled-components';
import { Table } from '../components/Table/Table';
import { TableHeader } from '../components/TableHeader/TableHeader';
import { TableRow } from '../components/TableRow/TableRow';
import { TableCell } from '../components/TableCell/TableCell';
import { Text } from '../components/Text/Text';
import { developerSetup } from '../data/portfolioData';

const Container = styled.main`
  max-width: 960px;
  margin: 0 auto;
  padding: 2rem 1.5rem;
`;

export const SetupPage: React.FC = () => (
  <Container>
    <Text content="Developer Setup" size="large" />
    <Table>
      <TableHeader>
        <TableRow>
          <TableCell>
            <strong>Category</strong>
          </TableCell>
          <TableCell>
            <strong>Configuration</strong>
          </TableCell>
        </TableRow>
      </TableHeader>
      <tbody>
        {developerSetup.map((row) => (
          <TableRow key={row.area}>
            <TableCell>{row.area}</TableCell>
            <TableCell>{row.details}</TableCell>
          </TableRow>
        ))}
      </tbody>
    </Table>
  </Container>
);

export default SetupPage;
