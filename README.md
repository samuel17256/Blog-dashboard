# TechiFy - Next.js Blogging Dashboard
  TechiFy is a personal blogging dashboard built with Next.js. It allows users to register, log in, create, manage, and track their blog posts with a clean and responsive UI.

## Features
**###User Authentication**

* Register and log in using email and password.

* Secure login with session token storage.

**###Dashboard**

* Personalized dashboard with welcome message.

* Shows number of posts created by the logged-in user.

**###Blog Post Management**

* Create new posts with title, content, category, and featured image.

* View, edit, and manage posts.

* Only the logged-in user can see and manage their own posts.

**###Categories**

* Posts can be assigned to different categories fetched from the API.

**###Responsive UI**

* Sidebar navigation with dashboard, posts, and manage blog links.

* Header and sidebar stay fixed for easy navigation.
## Getting Started

1. Clone the repository

```bash
git clone <your-repo-url>
cd <your-project-folder>
```
2. Install dependencies

```bash
npm install
# or
yarn
# or
pnpm install
```
3. Run the development server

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


## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
