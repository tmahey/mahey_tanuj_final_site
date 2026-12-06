import React from 'react';
import { NavLink } from 'react-router-dom';
import styled from 'styled-components';

const Nav = styled.nav`
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 2rem;
  background-color: #111827;
  color: #ffffff;
`;

const Brand = styled.span`
  font-size: 1.2rem;
  font-weight: 700;
`;

const Links = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 1.25rem;

  a {
    color: #d1d5db;
    text-decoration: none;
    font-weight: 500;
  }

  a.active {
    color: #ffffff;
    border-bottom: 2px solid #3b82f6;
    padding-bottom: 2px;
  }
`;

export const Navbar: React.FC = () => (
  <Nav>
    <Brand>Tanuj Mahey</Brand>
    <Links>
      <NavLink to="/" end>
        Basic Info
      </NavLink>
      <NavLink to="/work">Work</NavLink>
      <NavLink to="/skills">Skills</NavLink>
      <NavLink to="/resources">Resources</NavLink>
      <NavLink to="/setup">Developer Setup</NavLink>
    </Links>
  </Nav>
);

export default Navbar;
