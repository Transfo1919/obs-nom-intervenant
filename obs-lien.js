/* Lien avec OBS par son WebSocket (intégré à OBS, protocole v5).
   OBS : Outils > Paramètres du serveur WebSocket > Activer, port 4455, mot de passe.
   Les deux pages (bandeau et commande) s'y connectent ; la commande envoie un
   « évènement personnalisé » que le bandeau reçoit. */
"use strict";
const CANAL = "bethesda-intervenant";

async function sha256b64(texte) {
  const h = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(texte));
  return btoa(String.fromCharCode(...new Uint8Array(h)));
}

function lienObs({ port, motDePasse, surMessage, surEtat }) {
  let ws = null, ouvert = false, n = 0, attente = null;
  const etat = (e, detail) => surEtat && surEtat(e, detail);
  function connecter() {
    clearTimeout(attente);
    try { ws = new WebSocket(`ws://127.0.0.1:${port() || 4455}`); }
    catch (e) { etat("erreur", "Adresse refusée"); attente = setTimeout(connecter, 3000); return; }
    etat("connexion");
    ws.onmessage = async (m) => {
      const { op, d } = JSON.parse(m.data);
      if (op === 0) {  // Hello : OBS dit s'il faut un mot de passe
        const id = { rpcVersion: 1, eventSubscriptions: 1 };  // 1 = évènements généraux (dont CustomEvent)
        if (d.authentication) {
          const mdp = motDePasse() || "";
          if (!mdp) { etat("mdp", "OBS demande un mot de passe"); }
          const secret = await sha256b64(mdp + d.authentication.salt);
          id.authentication = await sha256b64(secret + d.authentication.challenge);
        }
        ws.send(JSON.stringify({ op: 1, d: id }));
      } else if (op === 2) { ouvert = true; etat("ok"); }
      else if (op === 5 && d.eventType === "CustomEvent" && d.eventData && d.eventData.canal === CANAL) surMessage && surMessage(d.eventData);
    };
    ws.onclose = (e) => {
      ouvert = false;
      // 4009 : mauvais mot de passe
      etat(e.code === 4009 ? "mdp" : "coupe", e.code === 4009 ? "Mot de passe refusé par OBS" : "OBS injoignable");
      attente = setTimeout(connecter, e.code === 4009 ? 8000 : 3000);
    };
    ws.onerror = () => {};
  }
  connecter();
  return {
    envoyer(donnees) {
      if (!ouvert) return false;
      ws.send(JSON.stringify({ op: 6, d: { requestType: "BroadcastCustomEvent", requestId: "r" + (++n), requestData: { eventData: { canal: CANAL, ...donnees } } } }));
      return true;
    },
    reconnecter() { if (ws) { ws.onclose = null; ws.close(); } connecter(); },
    get ouvert() { return ouvert; },
  };
}
