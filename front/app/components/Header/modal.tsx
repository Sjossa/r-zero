import "@/assets/css_modals/modals.connexion.css";
import { useState } from "react";
import { createPortal } from "react-dom";

export default function Modals({ onClose }: { onClose: () => void }) {
  const [inscription, setinscription] = useState(false);
  return (
    <div>
      {createPortal(
        <div className="modal">
          <div className="modal-content">
            <button className="close" onClick={() => onClose()}>
              x
            </button>
            <h3>Formulaire {inscription ? "d'inscription" : "de connexion"}</h3>
            <form action="post">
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
                <label htmlFor="password">
                  Veuillez entrer votre mot de passe
                </label>

                <input
                  type="password"
                  placeholder="Entrez votre mot de passe"
                  name="password"
                  id="password"
                />
              </fieldset>
            </form>
            <div className="button-footer">
              {!inscription && <button>Mot de passe oublié ?</button>}
              <button onClick={() => setinscription((prev) => !prev)}>
                {inscription ? "Se connecter" : "S'inscrire"}
              </button>
            </div>
            <p></p>
          </div>
        </div>,
        document.body,
      )}
    </div>
  );
}
