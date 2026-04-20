"use client";

import { useCallback, useEffect, useState } from "react";
import Menu from "../../components/Menu";
import StatsChartCard from "../../components/StatsChartCard";
import API from "../../lib/api";
import styles from "./StatsPage.module.css";

export default function StatsPage() {
  const [stats, setStats] = useState({
    totalSalary: 0,
    minSalary: 0,
    maxSalary: 0,
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadStats = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const token = localStorage.getItem("token");

      if (!token) {
        setStats({
          totalSalary: 0,
          minSalary: 0,
          maxSalary: 0,
        });
        setError("Token introuvable. Connecte-toi d'abord.");
        return;
      }

      const response = await API.get("/api/employees/stats", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = response?.data?.data || {};

      setStats({
        totalSalary: data.totalSalary || 0,
        minSalary: data.minSalary || 0,
        maxSalary: data.maxSalary || 0,
      });
    } catch (err) {
      setStats({
        totalSalary: 0,
        minSalary: 0,
        maxSalary: 0,
      });

      setError(
        err?.response?.data?.message ||
          "Impossible de charger les statistiques.",
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadStats();
  }, [loadStats]);

  return (
    <>
      <Menu />

      <div className={styles.page}>
        <div className={styles.layout}>
          <div className={styles.left}>
            <StatsChartCard
              totalSalary={stats.totalSalary}
              minSalary={stats.minSalary}
              maxSalary={stats.maxSalary}
            />
          </div>

          <div className={styles.right}>
            <div className={styles.summaryCard}>
              <div className={styles.topRow}>
                <p className={styles.sectionTag}>Bilan salarial</p>

                <button
                  type="button"
                  className={styles.reloadBtn}
                  onClick={loadStats}
                  disabled={loading}
                >
                  {loading ? "Chargement..." : "Actualiser"}
                </button>
              </div>

              {error ? <p className={styles.errorText}>{error}</p> : null}

              <div className={styles.infoBox}>
                <p className={styles.infoLabel}>TOTAL SALAIRE</p>
                <h3 className={styles.infoValue}>
                  {stats.totalSalary.toLocaleString()} Ar
                </h3>
                <span className={styles.infoHint}>
                  Montant global des salaires
                </span>
              </div>

              <div className={styles.infoBox}>
                <p className={styles.infoLabel}>SALAIRE MIN - MAX</p>
                <h3 className={styles.infoValue}>
                  {stats.minSalary.toLocaleString()} -{" "}
                  {stats.maxSalary.toLocaleString()} Ar
                </h3>
                <span className={styles.infoHint}>
                  Intervalle salarial actuel
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
