/* © 2026 SAS BELM DEVELOPPEMENT. Tous droits réservés.
   Jeu 28 : état de séance publié par la tour (sujet « h » du relais), signé avec sa clé (moteur, enveloppe.js).
   Partagé par joueur.html, projection.html et tdc.html. À proposer au moteur commun (règle 41). */
(function (AC) {
  'use strict';
  // Appelle surEtat(e) pour chaque état authentique et plus récent ; surFaux() pour un message non signé par la tour.
  // Les morceaux sont regroupés par version, sans se fier au numéro : un faux message ne peut pas bloquer les suivants.
  function recepteur(sid, clesPub, surEtat, surFaux) {
    const groupes = new Map(); let dernier = 0;
    return async function (o) {
      if (!o || o.v == null || !(o.n >= 1 && o.n <= 60) || !(o.i >= 0 && o.i < o.n)) return;
      const k = o.v + '/' + o.n; let g = groupes.get(k);
      if (!g) { g = new Array(o.n).fill(null); groupes.set(k, g); if (groupes.size > 20) groupes.delete(groupes.keys().next().value); }
      g[o.i] = String(o.d);
      if (g.some(x => x == null)) return;
      groupes.delete(k);
      let m = null, e = null;
      try { m = JSON.parse(g.join('')); } catch (x) {}
      if (m && m.m) e = await AC.ENVELOPPE.verifier(await clesPub, m);
      if (!e || e.k !== 'etat' || e.sid !== sid) { if (surFaux) surFaux(); return; }
      if (e.ts <= dernier) return;
      dernier = e.ts; surEtat(e);
    };
  }
  AC.ETAT = { recepteur };
})(window.AC = window.AC || {});
