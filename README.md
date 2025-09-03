This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.




Application de Gestion d’inventaire

o	Technologies utilisées: 
•	Next.js : Framework React pour le frontend et backend
•	Prisma : ORM pour communiquer avec la base de données.
•	MySQL : Base de données relationnelle.
•	TailwindCSS: Framework CSS pour le design.
 
o	Prérequis:
Avant d’exécuter le projet, assurez-vous d’avoir installé :
•	  Node.js (version 18.x ou plus recommandée)
•	  npm
•	  Serveur MySQL (ex: WAMP/XAMPP)

o	Installation:
Cloner le projet:
	git clone https://github.com/ton-compte/nom-du-projet.git
	cd nom-du-projet

Installer les dépendances:
	npm install

Générer le client Prisma:
	npx prisma generate

Configurer les variables d’environnement:
  Crée un fichier .env à la racine du projet avec par exemple:
     DATABASE_URL="mysql://user:password@localhost:3306/nom_base_de_donnee"
     NEXTAUTH_SECRET="votre_secret"
     NEXTAUTH_URL=http://localhost:3000


Importer la base de données:
  - Ouvrez phpMyAdmin, créez une base de données `nom_base_de_donnee`, puis importez le fichier `inventaire.sql` fourni à la racine du projet.

o	Lancer le projet :
	npm run dev
    Puis ouvrez http://localhost:3000 dans votre navigateur.

