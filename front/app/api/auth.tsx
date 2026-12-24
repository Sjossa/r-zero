import { useEffect, useState } from "react";

export function connexion() {
  const [isconnecter, SetIsconnected] = useState("");
  useEffect(() => {
    fetch(import.meta.env.REACT_APP_URL_API, {
      method: "POST",.then((response) => response.json()),
    });
  });
}
