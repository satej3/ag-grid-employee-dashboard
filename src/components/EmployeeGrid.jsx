import React, { useMemo, useRef } from "react";
import { AgGridReact } from "ag-grid-react";
import { ModuleRegistry, AllCommunityModule } from 'ag-grid-community';
import { FaSearch } from "react-icons/fa";
import styles from "./EmployeeGrid.module.css";

import "ag-grid-community/styles/ag-grid.css";
import "ag-grid-community/styles/ag-theme-alpine.css";

ModuleRegistry.registerModules([AllCommunityModule]);

const EmployeeGrid = ({ rowData }) => {
  const gridRef = useRef();

  const columnDefs = useMemo(() => [
    { 
      headerName: "ID", 
      field: "id", 
      maxWidth: 80, 
      minWidth: 60,
      sortable: true, 
      filter: true 
    },
    {
      headerName: "Full Name",
      valueGetter: (params) =>
        `${params.data.firstName} ${params.data.lastName}`,
      sortable: true,
      filter: true,
      flex: 1.5,
      minWidth: 150
    },
    { 
      field: "email", 
      flex: 2, 
      minWidth: 200,
      sortable: true, 
      filter: true 
    },
    { 
      field: "department", 
      filter: "agSetColumnFilter",
      flex: 1,
      minWidth: 120
    },
    { 
      field: "position",
      flex: 1.2,
      minWidth: 140
    },
    {
      field: "salary",
      valueFormatter: (params) =>
        `$${params.value.toLocaleString()}`,
      sortable: true,
      flex: 1,
      minWidth: 110
    },
    {
      field: "performanceRating",
      headerName: "Performance",
      cellStyle: (params) => ({
        color: params.value >= 4.5 ? "green" : "black",
        fontWeight: "bold"
      }),
      flex: 1,
      minWidth: 110
    },
    {
      field: "isActive",
      headerName: "Status",
      cellRenderer: (params) =>
        params.value ? "Active" : "Inactive",
      flex: 1,
      minWidth: 100
    }
  ], []);

  const defaultColDef = useMemo(() => ({
    resizable: true,
    sortable: true,
    filter: true
  }), []);

  const onFilterChange = (e) => {
    if (gridRef.current && gridRef.current.api) {
      gridRef.current.api.setGridOption('quickFilterText', e.target.value);
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.headerSection}>
        <div className={styles.titleSection}>
          <h2 className={styles.title}>
            Employee Directory
          </h2>
          <p className={styles.subtitle}>
            Search, filter, and manage employee information
          </p>
        </div>
        <div className={styles.searchContainer}>
          <FaSearch className={styles.searchIcon} />
          <input
            type="text"
            placeholder="Search employees..."
            onChange={onFilterChange}
            className={styles.searchInput}
          />
        </div>
      </div>

      <div
        className={`ag-theme-alpine ${styles.gridContainer}`}
      >
        <AgGridReact
          ref={gridRef}
          rowData={rowData}
          columnDefs={columnDefs}
          defaultColDef={defaultColDef}
          pagination={true}
          paginationPageSize={20}
          animateRows={true}
          rowHeight={window.innerWidth < 768 ? 35 : 40}
          headerHeight={window.innerWidth < 768 ? 35 : 40}
          suppressHorizontalScroll={false}
        />
      </div>
    </div>
  );
};

export default EmployeeGrid;
