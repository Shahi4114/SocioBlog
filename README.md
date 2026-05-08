# MegaBlog

MegaBlog is a React + Vite blog application backed by Appwrite. It includes user authentication, protected routes, rich-text post editing, featured image uploads, and post listing/detail pages.
MegaBlog is a full-stack blog application built with React, Vite, Appwrite, Redux Toolkit, and TinyMCE. Users can sign up, log in, create posts, upload featured images, edit their own posts, and browse published content.

## Tech Stack

- Vite
- React Router
- Redux Toolkit
- Appwrite
- Appwrite Auth, Database, and Storage
- TinyMCE rich text editor
- React Hook Form
- Tailwind CSS
- ESLint

## Features

- Sign up, log in, and log out with Appwrite Auth
- Persist the current user in Redux
- View active blog posts on the home page
- Create, edit, and delete posts
- Upload featured images to Appwrite Storage
- Write post content with TinyMCE
- Protect post management routes from unauthenticated users
- User signup, login, logout, and session restore
- Protected routes for authenticated users
- Create and edit blog posts
- Rich-text content editing with TinyMCE
- Featured image upload through Appwrite Storage
- Active/inactive post status
- Home page listing active posts
- All posts page for authenticated users
- Public post detail pages

## Prerequisites

Make sure you have these installed or configured:

- Node.js
- npm
- An Appwrite project
- A TinyMCE API key

## Getting Started
## Installation

### 1. Install dependencies
Clone the project, move into the app folder, and install dependencies:

```bash
npm install
```

### 2. Configure environment variables
## Environment Variables

Create a `.env` file in the project root and add your Appwrite and TinyMCE values:
Create a `.env` file in the project root:

```env
VITE_APPWRITE_URL="https://cloud.appwrite.io/v1"
VITE_APPWRITE_PROJECT_ID="your_project_id"
VITE_APPWRITE_DATABASE_ID="your_database_id"
VITE_APPWRITE_TABLE_ID="your_collection_or_table_id"
VITE_APPWRITE_TABLE_ID="your_posts_collection_id"
VITE_APPWRITE_BUCKET_ID="your_bucket_id"
VITE_RTE_API_KEY="your_tinymce_api_key"
```

> Note: the app currently reads `VITE_APPWRITE_TABLE_ID` from `src/conf/conf.js`.
The app reads these values in `src/conf/conf.js`.

### 3. Set up Appwrite
Important: the code currently expects `VITE_APPWRITE_TABLE_ID`. If your `.env.sample` uses `VITE_APPWRITE_COLLECTION_ID`, rename that key to `VITE_APPWRITE_TABLE_ID` in your real `.env` file.

In Appwrite, create:
## Appwrite Setup

- A project
- A database
- A collection/table for posts
- A storage bucket for featured images
Create the following resources in Appwrite:

The posts collection should include these attributes:
- Project
- Database
- Posts collection/table
- Storage bucket for featured images

- `title` - string
- `content` - string
- `featuredImage` - string
- `status` - string, for example `active` or `inactive`
- `userid` - string
Recommended posts collection attributes:

| Attribute | Type | Required | Notes |
| --- | --- | --- | --- |
| `title` | string | Yes | Blog post title |
| `content` | string | Yes | HTML content from TinyMCE |
| `featuredImage` | string | Yes | Appwrite Storage file ID |
| `status` | string | Yes | Expected values: `active`, `inactive` |
| `userid` | string | Yes | Author user ID |

The app uses the generated slug as the Appwrite document ID when creating a post.

Also configure Appwrite permissions so authenticated users can create posts and upload files, and public users can read active post data and image previews if that is the behavior you want.

Use the generated slug as the document ID when creating posts.
## Running Locally

### 4. Run the app
Start the development server:

```bash
npm run dev
```

Open the local URL printed by Vite in your browser.
Vite will print a local URL, usually:

```text
http://localhost:5173/
```

## Available Scripts

npm run dev
```

Starts the development server.
Runs the app in development mode.

```bash
npm run build
```

Creates a production build.
Builds the app for production.

```bash
npm run preview
```

Previews the production build locally.
Serves the production build locally.

```bash
npm run lint
```

Runs ESLint.
Runs ESLint across the project.

## Routes

| Route | Access | Description |
| --- | --- | --- |
| `/` | Public | Home page with active posts |
| `/login` | Guest | Login page |
| `/signup` | Guest | Signup page |
| `/all-posts` | Protected | Lists all posts |
| `/add-post` | Protected | Create a new post |
| `/edit-post/:slug` | Protected | Edit an existing post |
| `/post/:slug` | Public | View a single post |

## Project Structure

```text
src/
  appwrite/      Appwrite auth, database, and storage services
  components/    Shared UI components and post form
  conf/          Environment configuration
  pages/         Route-level pages
  store/         Redux store and auth slice
  appwrite/
    auth.js       Appwrite authentication service
    config.js     Appwrite database and storage service
  components/
    Header/       Header and logout button
    Footer/       Footer component
    post-form/    Blog post create/edit form
  conf/
    conf.js       Environment variable mapping
  pages/
    Home.jsx      Active post listing
    AllPosts.jsx  All post listing
    AddPost.jsx   Create post page
    EditPost.jsx  Edit post page
    Post.jsx      Post detail page
  store/
    authSlice.js  Auth state
    store.js      Redux store
```

## Routes
## Notes

- TinyMCE requires `VITE_RTE_API_KEY` to load the editor with your API key.
- Appwrite image previews are generated through `Storage.getFileView`.
- Only posts with `status` set to `active` are loaded on the home page.
- The app checks the current Appwrite session on startup and stores the user in Redux.

## Troubleshooting

If posts are not loading, confirm your Appwrite URL, project ID, database ID, collection ID, and permissions.

If the editor does not load, confirm that `VITE_RTE_API_KEY` is present and restart the Vite dev server after editing `.env`.

- `/` - Home page with active posts
- `/login` - Login page
- `/signup` - Signup page
- `/all-posts` - Protected list of posts
- `/add-post` - Protected create post page
- `/edit-post/:slug` - Protected edit post page
- `/post/:slug` - Public post detail page
If uploads fail, confirm the bucket ID and storage permissions in Appwrite.