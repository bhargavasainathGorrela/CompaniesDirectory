import React from 'react';
import './Filters.css';



const Filters = (props) => {
  return (
    <div className="filters-box">
      <div className="filters-grid">
        <div className="search-wrapper">
          <input
            type="text"
            value={props.searchTerm}
            placeholder="Search companies..."
            onChange={(e) => props.setSearchTerm(e.target.value)}
          />
        </div>

        <select value={props.selectedIndustry} onChange={(e) => props.setSelectedIndustry(e.target.value)}>
          <option value="">All Industries</option>
          {props.industries.map(i => <option key={i} value={i}>{i}</option>)}
        </select>

        <select value={props.selectedLocation} onChange={(e) => props.setSelectedLocation(e.target.value)}>
          <option value="">All Locations</option>
          {props.locations.map(l => <option key={l} value={l}>{l}</option>)}
        </select>

        <select value={props.sortBy} onChange={(e) => props.handleSort(e.target.value)}>
          <option value="name">Sort by Name</option>
          <option value="employees">Sort by Employees</option>
          <option value="founded">Sort by Founded Year</option>
        </select>
      </div>

      <div className="filters-footer">
        <span>Showing {props.paginatedCount} of {props.totalCount} companies</span>
        <button onClick={props.clearFilters}>Clear Filters</button>
      </div>
    </div>
  );
};

export default Filters;
