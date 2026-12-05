# Soundboard de la soirée

Soundboard web statique, pensée pour mobile. Les sons peuvent se superposer : chaque bouton lance ou arrête son propre audio.

## Ajouter un son (sans modifier le code)

1. Téléverse le fichier audio (MP3, WAV ou OGG) dans `assets/audio/`.
2. Modifie le fichier [assets/audio/sounds.json](assets/audio/sounds.json).
3. Ajoute un objet dans la liste, en indiquant le nom, le nom exact du fichier et un emoji :

```json
{"name":"Mon nouveau son","file":"mon-son.mp3","emoji":"😂"}
```

4. Enregistre le commit : le son apparaîtra sur le site après le déploiement GitHub Pages.

Les noms de fichiers doivent correspondre exactement. Pour ajouter plusieurs sons, ajoute plusieurs objets séparés par des virgules.

## Lancer / publier

Ouvre le site via GitHub Pages (Settings → Pages → Deploy from a branch → `main` → `/(root)`). Pour tester en local, utilise un petit serveur local : le navigateur doit pouvoir charger `assets/audio/sounds.json`.

> Les fichiers audio ajoutés au dépôt public seront accessibles publiquement.
