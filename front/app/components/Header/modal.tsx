import "@/assets/css_modals/modals.connexion.css";
import { useState } from "react";
import { createPortal } from "react-dom";
import { connexion, inscription } from "../../api/auth.js";
import { auth_schema, connexion_schema } from "../../schema/auth_schema.js";

export default function Modals({ onClose }: { onClose: () => void }) {
  const [inscriptionuser, setinscriptionuser] = useState(false);

  async function SubmitForm(e: React.SubmitEvent) {
    const form = e.target;
    e.preventDefault();
    if (!inscriptionuser) {
      const formData = new FormData(form);
      const username = formData.get("username");
      const passwords = formData.get("passwords");
      const results = connexion_schema.safeParse({ username, passwords });
      if (!results.success) {
        console.log(results.error);
        return;
      }
      await connexion(results.data);
    } else {
      const formData = new FormData(form);
      const username = formData.get("username");
      const passwords = formData.get("passwords");
      const mail = formData.get("mail");
      const results = auth_schema.safeParse({ username, passwords, mail });
      if (!results.success) {
        console.log(results.error);
        return;
      }
      await inscription(results.data);
    }
  }

  return (
    <div>
      {createPortal(
        <div className="modal">
          <div className="modal-content">
            <button className="close" onClick={() => onClose()}>
              x
            </button>
            <h3>
              Formulaire {inscriptionuser ? "d'inscription" : "de connexion"}
            </h3>
            <form onSubmit={SubmitForm}>
              <fieldset>
                <label htmlFor="pseudo">Veuillez entrer votre pseudo</label>

                <input
                  type="text"
                  placeholder="Entrez votre pseudo"
                  name="username"
                  id="pseudo"
                />
              </fieldset>

              <fieldset>
                <label htmlFor="passwords">
                  Veuillez entrer votre mot de passe
                </label>

                {inscriptionuser && (
                  <fieldset>
                    <label htmlFor="mail">
                      Veuillez entrer votre adresse mail
                    </label>

                    <input
                      type="email"
                      placeholder="Entrez votre adresse mail"
                      name="mail"
                      id="mail"
                    />
                  </fieldset>
                )}

                <input
                  type="password"
                  placeholder="Entrez votre mot de passe"
                  name="passwords"
                  id="passwords"
                />
              </fieldset>

              <div className="button-footer">
                {!inscription && (
                  <button type="button">Mot de passe oublié ?</button>
                )}
                <button
                  type="button"
                  onClick={() => setinscriptionuser((prev) => !prev)}
                >
                  {inscriptionuser ? "Se connecter" : "S'inscrire"}
                </button>
                <button type="submit">validez</button>
              </div>
            </form>
          </div>
        </div>,
        document.body,
      )}
    </div>
  );
}
