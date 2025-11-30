# Project Overview

This is a Next.js project called "x-post-automator" that appears to be a web application for automating posts on X (formerly Twitter). It uses NextAuth.js for authentication, allowing users to sign up and log in using either their email and password or their Google account. The project is set up to use MongoDB as its database, with Mongoose as the ODM. The frontend is built with React and styled with Tailwind CSS.

## Key Technologies

*   **Framework:** [Next.js](https://nextjs.org/)
*   **Authentication:** [NextAuth.js](https://next-auth.js.org/)
*   **Database:** [MongoDB](https://www.mongodb.com/) with [Mongoose](https://mongoosejs.com/)
*   **Styling:** [Tailwind CSS](https://tailwindcss.com/)
*   **Deployment:** The `README.md` suggests deploying on [Vercel](https://vercel.com/).

## Project Structure

*   `app/`: The main application directory, following the Next.js App Router structure.
    *   `app/api/`: API routes are defined here.
        *   `app/api/auth/[...nextauth]/route.js`: Handles all authentication logic for NextAuth.js.
        *   `app/api/register/route.js`: Handles user registration.
    *   `app/dashboard/`: A protected route for authenticated users.
    *   `app/signup/`: The page where users can sign up or log in.
    *   `app/layout.js`: The root layout of the application.
    *   `app/page.js`: The home page.
*   `components/`: Contains React components used throughout the application.
    *   `components/Provider.js`: A component that wraps the application with the NextAuth.js session provider.
*   `lib/`: Contains library code, such as database connection logic.
    *   `lib/mongoConnect.js`: Handles the connection to the MongoDB database.
    *   `lib/mongoose.js`: A utility for connecting to MongoDB using Mongoose.
*   `models/`: Contains Mongoose data models.
    *   `models/User.js`: The schema for the `User` collection in MongoDB.
*   `public/`: Contains static assets like images and fonts.

## Building and Running

### Prerequisites

*   Node.js and npm (or yarn, pnpm, bun)
*   A MongoDB database instance
*   Google OAuth credentials (for Google login)

### Configuration

Create a `.env.local` file in the root of the project and add the following environment variables:

```
MONGO_URI=<your-mongodb-connection-string>
GOOGLE_CLIENT_ID=<your-google-client-id>
GOOGLE_CLIENT_SECRET=<your-google-client-secret>
NEXTAUTH_SECRET=<your-nextauth-secret>
NEXTAUTH_URL=http://localhost:3000
```

You can generate a `NEXTAUTH_SECRET` by running the following command in your terminal:

```bash
openssl rand -base64 32
```

### Running the Development Server

To run the application in development mode, use the following command:

```bash
npm run dev
```

The application will be available at [http://localhost:3000](http://localhost:3000).

### Building for Production

To build the application for production, use the following command:

```bash
npm run build
```

### Running in Production

To start a production server, use the following command:

```bash
npm run start
```

## Development Conventions

### Linting

The project uses ESLint for linting. To run the linter, use the following command:

```bash
npm run lint
```

### Testing

There are no testing frameworks or scripts configured in this project.

TODO: Add a testing framework like Jest or Playwright and write tests for the application.
