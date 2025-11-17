import React from 'react';
import './CompanyCard.css';
import { Building2, MapPin, Briefcase, Users } from 'lucide-react';

const CompanyCard = ({ company }) => {
  return (
    <div className="company-card">
      <div className="company-header">
        <div className="company-icon">
          <Building2 className="icon-blue" />
        </div>

        <div>
          <h3 className="company-title">{company.name}</h3>
          <p className="company-founded">Founded {company.founded}</p>
        </div>
      </div>

      <div className="company-details">
        <p><MapPin className="icon" /> {company.location}</p>
        <p><Briefcase className="icon" /> {company.industry}</p>
        <p><Users className="icon" /> {company.employees} employees</p>
      </div>
    </div>
  );
};

export default CompanyCard;
