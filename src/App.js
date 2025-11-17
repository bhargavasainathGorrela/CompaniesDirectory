import React, { useState, useEffect, useMemo } from 'react';
import "./App.css";

import { mockCompanies } from "./data/mockCompanies";
import CompanyCard from "./components/CompanyCard";
import Filters from "./components/Filters";
import Pagination from "./components/Pagination";

const App = () => {
  const [companies, setCompanies] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedIndustry, setSelectedIndustry] = useState('');
  const [selectedLocation, setSelectedLocation] = useState('');
  const [sortBy, setSortBy] = useState('name');
  const [sortOrder, setSortOrder] = useState('asc');
  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = 6;

  useEffect(() => {
    setCompanies(mockCompanies);
  }, []);

  const industries = [...new Set(companies.map(c => c.industry))].sort();
  const locations = [...new Set(companies.map(c => c.location))].sort();

  const filteredCompanies = useMemo(() => {
    let data = companies.filter(c =>
      c.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
      (!selectedIndustry || c.industry === selectedIndustry) &&
      (!selectedLocation || c.location === selectedLocation)
    );

    data.sort((a, b) => {
      let val =
        sortBy === "name"
          ? a.name.localeCompare(b.name)
          : a[sortBy] - b[sortBy];

      return sortOrder === "asc" ? val : -val;
    });

    return data;
  }, [companies, searchTerm, selectedIndustry, selectedLocation, sortBy, sortOrder]);

  const totalPages = Math.ceil(filteredCompanies.length / itemsPerPage);
  const paginatedCompanies = filteredCompanies.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handleSort = (field) => {
    if (sortBy === field) setSortOrder(sortOrder === "asc" ? "desc" : "asc");
    else {
      setSortBy(field);
      setSortOrder("asc");
    }
  };

  const clearFilters = () => {
    setSearchTerm("");
    setSelectedIndustry("");
    setSelectedLocation("");
    setSortBy("name");
    setSortOrder("asc");
  };

  return (
    <div className="app-container">

      <h1 className="app-title">Companies Directory</h1>

      <Filters
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        industries={industries}
        locations={locations}
        selectedIndustry={selectedIndustry}
        setSelectedIndustry={setSelectedIndustry} // ADD THIS
        selectedLocation={selectedLocation}
        setSelectedLocation={setSelectedLocation} // ADD THIS
        sortBy={sortBy}
        handleSort={handleSort}
        clearFilters={clearFilters}
        paginatedCount={paginatedCompanies.length}
        totalCount={filteredCompanies.length}
      />

      <div className="company-grid">
        {paginatedCompanies.map(c => (
          <CompanyCard key={c.id} company={c} />
        ))}
      </div>

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        setCurrentPage={setCurrentPage}
      />
    </div>
  );
};

export default App;