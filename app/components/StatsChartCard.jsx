"use client";

import styles from "./StatsChartCard.module.css";

export default function StatsChartCard({
  totalSalary = 0,
  minSalary = 0,
  maxSalary = 0,
}) {
  const values = [
    { label: "Min", value: minSalary, colorClass: "orange" },
    { label: "Max", value: maxSalary, colorClass: "green" },
    { label: "Total", value: totalSalary, colorClass: "blue" },
  ];

  const maxValue = Math.max(...values.map((item) => item.value), 1);

  return (
    <section className={styles.card}>
      <div className={styles.header}>
        <div>
          <p className={styles.eyebrow}>Statistiques salariales</p>
          <h2 className={styles.title}>Aperçu graphique</h2>
        </div>
      </div>

      <div className={styles.chartCard}>
        <div className={styles.chartGrid}>
          <span>100%</span>
          <span>75%</span>
          <span>50%</span>
          <span>25%</span>
          <span>0%</span>
        </div>

        <div className={styles.chartArea}>
          {values.map((bar) => {
            const heightPercent = Math.max((bar.value / maxValue) * 100, 6);

            return (
              <div key={bar.label} className={styles.barGroup}>
                <div className={styles.barValue}>
                  {bar.value.toLocaleString()} Ar
                </div>

                <div className={styles.barTrack}>
                  <div
                    className={`${styles.barFill} ${styles[bar.colorClass]}`}
                    style={{ height: `${heightPercent}%` }}
                  />
                </div>

                <span className={styles.barLabel}>{bar.label}</span>
              </div>
            );
          })}
        </div>
      </div>

      <div className={styles.legend}>
        <div className={styles.legendItem}>
          <span className={`${styles.dot} ${styles.orange}`} />
          Salaire minimum
        </div>
        <div className={styles.legendItem}>
          <span className={`${styles.dot} ${styles.green}`} />
          Salaire maximum
        </div>
        <div className={styles.legendItem}>
          <span className={`${styles.dot} ${styles.blue}`} />
          Salaire total
        </div>
      </div>
    </section>
  );
}
