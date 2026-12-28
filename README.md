# Nom de l'intervenant pour OBS

Un bandeau animé en bas à gauche du direct, avec le nom de la personne qui parle et son rôle.
On le commande depuis un petit panneau placé dans la fenêtre d'OBS.

![Le bandeau sur la caméra](apercu/apercu-F2.png)

<img src="apercu/cap-dock.png" width="300" alt="Le panneau de commande dans OBS">

- Tout se passe sur l'ordinateur d'OBS : pas de serveur, pas d'internet, rien à installer.
- Le lien entre le panneau et le bandeau passe par le WebSocket intégré à OBS (version 28 et plus).
- Fonctionne sur Windows et sur Mac.

## Les fichiers

| Fichier | Rôle |
|---|---|
| `intervenant.html` | le bandeau, à mettre en source Navigateur (1920 × 1080, fond transparent) |
| `commande.html` | le panneau de commande, à mettre en dock |
| `obs-lien.js` | la connexion au WebSocket d'OBS, utilisée par les deux pages |

## Installation (une seule fois)

1. Télécharger le dossier (bouton **Code > Download ZIP**) et le garder au même endroit.
2. OBS > **Outils > Paramètres du serveur WebSocket** : cocher **Activer le serveur WebSocket**,
   garder l'authentification, cliquer **Afficher les informations de connexion** et copier le mot de passe.
3. Dans les scènes voulues, ajouter une source **Navigateur** :
   - décocher « Fichier local » ;
   - URL : `file:///chemin/vers/intervenant.html?mdp=LE_MOT_DE_PASSE`
     (sur Mac le chemin commence par `file:///Users/...`, sur Windows par `file:///C:/...`) ;
   - largeur 1920, hauteur 1080.
   - Si le port n'est pas 4455, ajouter `&port=XXXX` à la fin.
4. **Docks > Docks de navigateur personnalisés** : nom « Intervenant », URL `file:///chemin/vers/commande.html`.
5. Dans le dock, ouvrir **Réglages** en bas et coller le même mot de passe.
   Le point devient vert : « Relié à OBS ».

## Pendant le culte

1. Taper le nom, ou cliquer sur une personne déjà enregistrée.
2. Choisir le rôle (Prédication, Louange, Lecture de la Bible…).
3. Cliquer **Afficher**. Le bandeau repart seul après 8 ou 15 secondes, ou reste jusqu'à **Cacher**.

« Garder ce nom dans la liste » enregistre la personne pour les prochaines fois.

## Essayer sans OBS

Ouvrir `intervenant.html?demo=1&nom=Pasteur%20Jean%20Dupont&role=Prédication` dans un navigateur.
