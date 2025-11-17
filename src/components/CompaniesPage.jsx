import React, { useState } from "react";
import Filters from "./Filters";
import mockCompanies from "./mockCompanies";


function CompaniesPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedIndustry, setSelectedIndustry] = useState("");
  const [selectedLocation, setSelectedLocation] = useState("");
  const [sortBy, setSortBy] = useState("name");

  const industries = [...new Set(mockCompanies.map(c => c.industry))];
  const locations = [...new Set(mockCompanies.map(c => c.location))];

  const handleSort = (value) => {
    setSortBy(value);
  };

  const clearFilters = () => {
    setSearchTerm("");
    setSelectedIndustry("");
    setSelectedLocation("");
    setSortBy("name");
  };

  const filteredCompanies = mockCompanies
    .filter(c =>
      c.name.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .filter(c =>
      selectedIndustry ? c.industry === selectedIndustry : true
    )
    .filter(c =>
      selectedLocation ? c.location === selectedLocation : true
    );

  return (
    <div>
      <Filters
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        industries={industries}
        locations={locations}
        selectedIndustry={selectedIndustry}
        setSelectedIndustry={setSelectedIndustry} 
        selectedLocation={selectedLocation}
        setSelectedLocation={setSelectedLocation} 
        sortBy={sortBy}
        handleSort={handleSort}
        clearFilters={clearFilters}
        paginatedCount={filteredCompanies.length}
        totalCount={mockCompanies.length}
      />

      <div>
        {filteredCompanies.map((c, index) => (
          <div key={index}>
            <h3>{c.name}</h3>
            <p>{c.industry} — {c.location}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default CompaniesPage;
