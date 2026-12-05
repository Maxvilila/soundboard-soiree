# Soundboard de la soirée

Soundboard web statique, pensée pour mobile. Les sons peuvent se superposer : chaque bouton lance ou arrête son propre audio.

## Installation des sons

Place les 7 fichiers WAV dans `assets/audio/` avec ces noms exacts :

- `aaaaaaaanim.wav`
- `bizkit.wav`
- `bourlingue je te tue.wav`
- `moi j'ai pas les gauffres.wav`
- `nik les koles.wav`
- `pas les gauffres.wav`
- `Pour la kfet.wav`

## Lancer en local

Ouvre `index.html` dans un navigateur. Pour un hébergement, active GitHub Pages sur la branche `main`, dossier `/ (root)`.

## Ajouter un son

Ajoute son fichier dans `assets/audio/`, puis ajoute une entrée dans le tableau `sounds` de `app.js`.

> Les fichiers audio ne sont pas inclus dans ce premier commit : ajoute-les dans `assets/audio/` avant de publier le site.