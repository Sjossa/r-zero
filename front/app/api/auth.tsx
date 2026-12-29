import type {
  user_Auth_Types,
  user_Connexion_Types,
} from "../types/user.types.js";

export async function inscription(prop: user_Auth_Types) {
  const apiUrl = import.meta.env.VITE_APP_URL_API;
  if (!apiUrl) {
    throw new Error("VITE_APP_URL_API est manquant dans l'environnement");
  }

  try {
    const reponse = await fetch(
      import.meta.env.VITE_APP_URL_API + "user/inscription",
      {
        method: "POST",
        body: JSON.stringify({
          user_name: prop.username,
          passwords: prop.passwords,
          mail: prop.mail,
        }),
        headers: {
          "Content-type": "application/json",
        },
      },
    );
    if (!reponse.ok) {
      throw new Error(`Statut de réponse : ${reponse.status}`);
    }

    const data = await reponse.json();

    return data;
  } catch (error) {
    throw new Error(`Statut de réponse : ${Response.error()}`);
  }
}

export async function connexion(prop: user_Connexion_Types) {
  const apiUrl = import.meta.env.VITE_APP_URL_API;
  if (!apiUrl) {
    throw new Error("VITE_APP_URL_API est manquant dans l'environnement");
  }

  try {
    const reponse = await fetch(
      import.meta.env.VITE_APP_URL_API + "user/connexion",
      {
        method: "POST",
        body: JSON.stringify({
          user_name: prop.username,
          passwords: prop.passwords,
        }),
        headers: {
          "Content-type": "application/json",
        },
      },
    );
    if (!reponse.ok) {
      throw new Error(`Statut de réponse : ${reponse.status}`);
    }

    const data = await reponse.json();

    return data;
  } catch (error) {
    throw new Error(`Statut de réponse : ${Response.error()}`);
  }
}
