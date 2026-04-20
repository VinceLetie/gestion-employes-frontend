"use client";

import { useState } from "react";
import Image from "next/image";
import styles from "./AjoutEmployeePage.module.css";
import Menu from "../../components/Menu";
import API from "../../lib/api";

function getFriendlyErrorMessage(err) {
  const backendMessage = err?.response?.data?.message || "";

  if (!backendMessage) {
    return "Erreur lors de l'ajout de l'employé.";
  }

  if (
    backendMessage.includes("E11000") ||
    backendMessage.includes("duplicate key") ||
    backendMessage.includes("numEmp_1")
  ) {
    return "Ce numéro employé existe déjà.";
  }

  if (
    backendMessage.toLowerCase().includes("validation") ||
    backendMessage.toLowerCase().includes("invalid")
  ) {
    return "Les données saisies sont invalides.";
  }

  if (
    backendMessage.toLowerCase().includes("token") ||
    backendMessage.toLowerCase().includes("access denied")
  ) {
    return "Session invalide. Connecte-toi à nouveau.";
  }

  return "Erreur lors de l'ajout de l'employé.";
}

export default function AjoutEmployeePage() {
  const [formData, setFormData] = useState({
    numEmp: "",
    nom: "",
    salaire: "",
  });

  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setIsError(false);

    if (!formData.numEmp || !formData.nom || !formData.salaire) {
      setIsError(true);
      setMessage("Veuillez remplir tous les champs.");
      return;
    }

    if (Number(formData.salaire) < 0) {
      setIsError(true);
      setMessage("Le salaire doit être supérieur ou égal à 0.");
      return;
    }

    const token = localStorage.getItem("token");

    if (!token) {
      setIsError(true);
      setMessage("Token introuvable. Connecte-toi d'abord.");
      return;
    }

    try {
      setLoading(true);

      const response = await API.post(
        "/api/employees",
        {
          numEmp: Number(formData.numEmp),
          nom: formData.nom.trim(),
          salaire: Number(formData.salaire),
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      setIsError(false);
      setMessage("Employé ajouté avec succès !");

      setFormData({
        numEmp: "",
        nom: "",
        salaire: "",
      });
    } catch (err) {
      setIsError(true);
      setMessage(getFriendlyErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Menu />

      <div className={styles.page}>
        <div className={styles.card}>
          <div className={styles.left}>
            <form className={styles.form} onSubmit={handleSubmit}>
              <div className={styles.field}>
                <label className={styles.label}>Num:</label>
                <input
                  type="number"
                  name="numEmp"
                  value={formData.numEmp}
                  onChange={handleChange}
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
                />
              </div>

              <button
                type="submit"
                className={styles.addBtn}
                disabled={loading}
              >
                <Image
                  src="/images/plus.png"
                  alt="Plus"
                  width={28}
                  height={28}
                  className={styles.plusIcon}
                />
                <span>{loading ? "AJOUT..." : "AJOUTER"}</span>
              </button>

              {message ? (
                <p
                  className={`${styles.message} ${
                    isError ? styles.errorMessage : styles.successMessage
                  }`}
                >
                  {message}
                </p>
              ) : null}
            </form>
          </div>

          <div className={styles.right}>
            <h1 className={styles.title}>
              FORMULAIRE
              <br />
              POUR
              <br />
              AJOUTER UN
              <br />
              EMPLOYEE
            </h1>

            <div className={styles.illustrationBox}>
              <Image
                src="/images/id-card.png"
                alt="ID Card"
                width={200}
                height={200}
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
