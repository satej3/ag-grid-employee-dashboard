import React, { useMemo } from "react";
import { FaUsers, FaUserCheck, FaDollarSign } from "react-icons/fa";
import styles from "./KPISection.module.css";

const KPISection = ({ data }) => {
  const stats = useMemo(() => {
    const totalEmployees = data.length;
    const activeEmployees = data.filter(emp => emp.isActive).length;
    const avgSalary =
      data.reduce((acc, emp) => acc + emp.salary, 0) / totalEmployees;

    return {
      totalEmployees,
      activeEmployees,
      avgSalary: avgSalary.toFixed(0)
    };
  }, [data]);

  return (
    <div className={styles.container}>
      <Card 
        title="Total Employees" 
        value={stats.totalEmployees} 
        icon={<FaUsers />}
        variant="blue"
      />
      <Card 
        title="Active Employees" 
        value={stats.activeEmployees} 
        icon={<FaUserCheck />}
        variant="pink"
      />
      <Card 
        title="Average Salary" 
        value={`$${stats.avgSalary}`} 
        icon={<FaDollarSign />}
        variant="cyan"
      />
    </div>
  );
};

const Card = ({ title, value, icon, variant }) => {
  const borderClass = `${styles.cardTopBorder} ${styles[`gradient${variant.charAt(0).toUpperCase() + variant.slice(1)}`]}`;
  const valueClass = `${styles.cardValue} ${styles[`value${variant.charAt(0).toUpperCase() + variant.slice(1)}`]}`;
  
  return (
    <div className={styles.card}>
      <div className={borderClass} />
      <div className={styles.cardHeader}>
        <span className={styles.cardIcon}>{icon}</span>
        <h4 className={styles.cardTitle}>{title}</h4>
      </div>
      <h2 className={valueClass}>{value}</h2>
    </div>
  );
};

export default KPISection;
