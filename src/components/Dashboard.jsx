
import { employees } from "../data/employees.js";
import KPISection from "./KPISection";
import EmployeeGrid from "./EmployeeGrid";
import styles from "./Dashboard.module.css";

const Dashboard = () => {
  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1 className={styles.title}>
          Employee Management Dashboard
        </h1>
      </div>
      <KPISection data={employees} />
      <EmployeeGrid rowData={employees} />
    </div>
  );
};


export default Dashboard;
