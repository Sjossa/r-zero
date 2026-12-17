# R-zero (Charlie v2)

Ceprojet consiste à réapprendre les bonne maniéres de different language et de faire une version plus propre au projet Charlie

## Stack technique

### Front

| Technologie  | Version |
| ------------ | ------- |
| React        | 19      |
| TypeScript   | 7.0.2   |
| React Router | 8.5.5   |
| Vite         | 8.4.4   |
| Node.js      | 26      |

### Back

| Technologie            | Version |
| ---------------------- | ------- |
| Express                | 5.3.0   |
| pg (client PostgreSQL) | 8.23.1  |
| TypeScript             | 7.0.2   |

## Prérequis

- Node.js 26
- npm
- Un serveur PostgreSQL accessible

## Installation

```bash
git clone <url-du-depot>
cd <nom-du-projet>

# Front
cd front
npm install

# Back
cd ../back
npm install
```

## Lancement en développement

Dans un premier terminal, depuis la racine du projet :

```bash
cd front
npm run dev
```

Dans un second terminal :

```bash
cd back
npm run dev
```
