"use client";

import { useEffect, useState } from "react";
import styles from "./EditEmployeeModal.module.css";

export default function EditEmployeeModal({
  isOpen,
  employee,
  onClose,
  onSubmit,
  loading = false,
}) {
  const [formData, setFormData] = useState({
    numEmp: "",
    nom: "",
    salaire: "",
  });

  useEffect(() => {
    if (employee) {
      setFormData({
        numEmp: employee.numEmp ?? "",
        nom: employee.nom ?? "",
        salaire: employee.salaire ?? "",
      });
    }
  }, [employee]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }

    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isOpen]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === "salaire" ? value : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    onSubmit?.({
      numEmp: Number(formData.numEmp),
      nom: formData.nom.trim(),
      salaire: Number(formData.salaire),
    });
  };

  if (!isOpen) return null;

  return (
    <div className={styles.overlay}>
      <div className={styles.modal}>
        <button
          type="button"
          className={styles.closeBtn}
          onClick={onClose}
          aria-label="Fermer"
        >
          ×
        </button>

        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.field}>
            <label className={styles.label}>Num:</label>
            <input
              type="number"
              name="numEmp"
              value={formData.numEmp}
              readOnly
              className={styles.input}
            />
          </div>

          <div className={styles.field}>
            <label className={styles.label}>Nom :</label>
            <input
              type="text"
              name="nom"
              value={formData.nom}
              onChange={handleChange}
              className={styles.input}
              required
            />
          </div>

          <div className={styles.field}>
            <label className={styles.label}>Salaire :</label>
            <input
              type="number"
              name="salaire"
              value={formData.salaire}
              onChange={handleChange}
              className={styles.input}
              min="0"
              required
            />
          </div>

          <div className={styles.actions}>
            <button
              type="button"
              className={`${styles.btn} ${styles.cancelBtn}`}
              onClick={onClose}
            >
              ANNULER
            </button>

            <button
              type="submit"
              className={`${styles.btn} ${styles.submitBtn}`}
              disabled={loading}
            >
              {loading ? "MODIFICATION..." : "MODIFIER"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
