"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import styles from "./login.module.css";

function getFriendlyMessage(data, isRegister) {
  const msg = data?.message || "";

  if (!msg) {
    return isRegister
      ? "Impossible de créer le compte."
      : "Impossible de se connecter.";
  }

  const lower = msg.toLowerCase();

  if (lower.includes("username and password are required")) {
    return "Le nom d'utilisateur et le mot de passe sont obligatoires.";
  }

  if (lower.includes("username already exists")) {
    return "Ce nom d'utilisateur existe déjà.";
  }

  if (lower.includes("invalid credentials")) {
    return "Nom d'utilisateur ou mot de passe incorrect.";
  }

  if (lower.includes("jwt_secret is not configured")) {
    return "Le serveur de connexion est mal configuré.";
  }

  if (lower.includes("internal server error")) {
    return "Erreur serveur. Réessaie plus tard.";
  }

  return msg;
}

export default function LoginPage() {
  const router = useRouter();

  const [isRegister, setIsRegister] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const resetMessages = () => {
    setErrorMessage("");
    setSuccessMessage("");
  };

  const handleSwitchMode = () => {
    setIsRegister((prev) => !prev);
    setUsername("");
    setPassword("");
    resetMessages();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    resetMessages();

    const cleanUsername = username.trim();
    const cleanPassword = password.trim();

    if (!cleanUsername || !cleanPassword) {
      setErrorMessage("Veuillez remplir tous les champs.");
      return;
    }

    const url = isRegister
      ? "http://localhost:5000/auth/register"
      : "http://localhost:5000/auth/login";

    try {
      setLoading(true);

      const res = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username: cleanUsername,
          password: cleanPassword,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setErrorMessage(getFriendlyMessage(data, isRegister));
        return;
      }

      if (isRegister) {
        setSuccessMessage("Compte créé avec succès.");
        setIsRegister(false);
        setUsername("");
        setPassword("");
        return;
      }

      const token = data?.data?.token;

      if (!token) {
        setErrorMessage("Token introuvable dans la réponse du serveur.");
        return;
      }

      localStorage.setItem("token", token);
      setSuccessMessage("Connexion réussie.");

      setUsername("");
      setPassword("");

      router.push("/dashboard/add");
    } catch (error) {
      setErrorMessage("Impossible de contacter le serveur.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className={styles.page}>
      <section className={styles.wrapper}>
        <div className={styles.left}>
          <h1>{isRegister ? "CRÉATION DE COMPTE" : "BIENVENUE !"}</h1>

          <p>
            {isRegister ? (
              <>
                Veuillez remplir votre nom et votre mot de passe pour créer
                votre compte.
              </>
            ) : (
              <>
                Veuillez entrer votre nom
                <br />
                et votre mot de passe pour vous
                <br />
                connecter.
              </>
            )}
          </p>
        </div>

        <div className={styles.card}>
          <form className={styles.form} onSubmit={handleSubmit}>
            <label htmlFor="username">Nom :</label>
            <input
              id="username"
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              disabled={loading}
            />

            <label htmlFor="password">Mot de passe :</label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              disabled={loading}
            />

            <button type="submit" disabled={loading}>
              {loading
                ? isRegister
                  ? "CRÉATION..."
                  : "CONNEXION..."
                : isRegister
                  ? "CRÉER LE COMPTE"
                  : "SE CONNECTER"}
            </button>

            {errorMessage && (
              <p className={`${styles.message} ${styles.errorMessage}`}>
                {errorMessage}
              </p>
            )}

            {successMessage && (
              <p className={`${styles.message} ${styles.successMessage}`}>
                {successMessage}
              </p>
            )}

            <p className={styles.linkText}>
              {isRegister
                ? "Vous avez déjà un compte ? "
                : "Vous n’avez pas encore de compte ? "}
              <span onClick={handleSwitchMode}>
                {isRegister ? "Se connecter" : "Cliquer ici"}
              </span>
            </p>
          </form>
        </div>
      </section>
    </main>
  );
}
