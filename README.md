# Chill Pomodoro

Chill Pomodoro est une application web moderne qui combine la méthode Pomodoro avec une ambiance relaxante pour booster votre productivité tout en douceur.

## Fonctionnalités

- **Timer Pomodoro** : Choisissez la durée de votre session (15, 20, 25, 30 ou 45 minutes) et suivez le temps restant en temps réel.
- **Contrôles intuitifs** : Boutons Play/Pause/Stop pour gérer votre session facilement.
- **Sélection dynamique** : Sélectionnez la durée via des boutons ou un slider interactif.
- **Ambiance sonore** : Lancez automatiquement une musique YouTube relaxante pendant votre session.
- **Fond vidéo immersif** : Un fond animé pour une expérience visuelle apaisante.
- **Aide intégrée** : Un bouton "?" affiche une explication claire de la méthode Pomodoro.
- **Transitions animées** : Interface fluide grâce à Framer Motion.

## Technologies utilisées

- **React** : Interface utilisateur dynamique.
- **TypeScript** : Typage sécurisé et maintenabilité.
- **Framer Motion** : Animations et transitions modernes.
- **Tailwind CSS** : Design réactif et élégant.
- **React Player** : Intégration audio YouTube.
- **Vite** : Build ultra-rapide et développement moderne.

## Installation

1. Clonez le dépôt :
   ```sh
   git clone https://github.com/Andy-Vasseur/Chill-Pomodoro.git
   ```
2. Installez les dépendances :
   ```sh
   npm install
   ```
3. Lancez le serveur de développement :
   ```sh
   npm run dev
   ```
4. Accédez à l'application sur [http://localhost:5173](http://localhost:5173)

## Structure du projet

```
├── public/
│   └── icons/
├── src/
│   ├── App.tsx
│   ├── index.css
│   ├── main.tsx
│   └── components/
│       └── Buttons/
│           └── index.tsx
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

## Méthode Pomodoro

La méthode Pomodoro consiste à travailler par intervalles de 25 minutes (appelés "pomodoros"), suivis de courtes pauses. Après 4 pomodoros, prenez une pause plus longue pour maximiser votre concentration et éviter la fatigue.

## Contribuer

Les contributions sont les bienvenues ! N'hésitez pas à ouvrir une issue ou une pull request pour proposer des améliorations ou corriger des bugs.

## Licence

Ce projet est sous licence MIT.

---

**Chill, focus & enjoy your productivity, Pomodoro!**
