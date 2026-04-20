"use client";

import { FaPen, FaTrash, FaSyncAlt } from "react-icons/fa";
import styles from "./EmployeesTable.module.css";

export default function EmployeesTable({
  employees = [],
  loading = false,
  error = "",
  message = "",
  onReload,
  onEdit,
  onDelete,
}) {
  return (
    <div className={styles.wrapper}>
      <div className={styles.tableCard}>
        <div className={styles.headerRow}>
          <div className={styles.colNum}>Num</div>
          <div className={styles.colNom}>Nom</div>
          <div className={styles.colSalaire}>Salaire(Ar)</div>
          <div className={styles.colObs}>OBS</div>

          <div className={styles.colActions}>
            <button
              type="button"
              className={styles.refreshBtn}
              onClick={onReload}
              title="Actualiser"
              aria-label="Actualiser"
            >
              <FaSyncAlt />
            </button>
          </div>
        </div>

        <div className={styles.body}>
          {loading ? (
            <div className={styles.stateRow}>Chargement...</div>
          ) : error ? (
            <div className={styles.stateRowError}>{error}</div>
          ) : employees.length === 0 ? (
            <div className={styles.stateRow}>Aucun employé trouvé.</div>
          ) : (
            employees.map((emp, index) => (
              <div
                key={emp._id || emp.numEmp || index}
                className={`${styles.dataRow} ${
                  index % 2 === 0 ? styles.rowLight : styles.rowDark
                }`}
              >
                <div className={styles.colNum}>{emp.numEmp}</div>
                <div className={styles.colNom}>{emp.nom}</div>
                <div className={styles.colSalaire}>{emp.salaire}</div>
                <div className={styles.colObs}>{emp.obs}</div>

                <div className={styles.colActions}>
                  <button
                    type="button"
                    className={`${styles.actionBtn} ${styles.editBtn}`}
                    onClick={() => onEdit?.(emp)}
                    title="Modifier"
                    aria-label={`Modifier ${emp.nom}`}
                  >
                    <FaPen />
                  </button>

                  <button
                    type="button"
                    className={`${styles.actionBtn} ${styles.deleteBtn}`}
                    onClick={() => onDelete?.(emp)}
                    title="Supprimer"
                    aria-label={`Supprimer ${emp.nom}`}
                  >
                    <FaTrash />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {message ? <p className={styles.message}>{message}</p> : null}
    </div>
  );
}
