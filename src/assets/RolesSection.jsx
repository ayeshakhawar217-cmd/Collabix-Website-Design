import React from 'react';
import './RolesSection.css';
import { Users, Megaphone, Box, DollarSign } from 'lucide-react';

const roles = [
  {
    title: 'Consulting',
    desc: 'Offer guidance to startups and grow your network.',
    icon: <Users size={40} />,
  },
  {
    title: 'Marketing',
    desc: 'Pitch your startup ideas and find the right partners.',
    icon: <Megaphone size={40} />,
  },
  {
    title: 'Resources',
    desc: 'Connect with innovators and expand your product lineup.',
    icon: <Box size={40} />,
  },
  {
    title: 'Finance',
    desc: 'Discover and fund promising startups.',
    icon: <DollarSign size={40} />,
  },
];

const RolesSection = () => {
  return (
    <section className="roles-section" id="roles">
      <div className="roles-grid">
        {roles.map((role, index) => (
          <div className="role-card" key={index}>
            <div className="role-icon">{role.icon}</div>
            <h3 className="role-name">{role.title}</h3>
            <p className="role-desc">{role.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default RolesSection;