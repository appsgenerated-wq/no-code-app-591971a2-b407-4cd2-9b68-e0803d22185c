# FoodApp - A Manifest-Powered Recipe Sharing Platform

Welcome to FoodApp! This is a modern, full-stack recipe sharing application built with React for the frontend and powered entirely by Manifest for the backend.

## Features

- **User Authentication**: Secure user sign-up and login.
- **Recipe Management**: Authenticated users can create, view, and delete their own recipes.
- **Public Recipe Gallery**: All published recipes are visible to everyone.
- **Image Uploads**: Users can upload a photo for each recipe.
- **Role-Based Access**: Secure policies ensure users can only manage their own content.
- **Automatic Admin Panel**: A complete admin interface is available for managing users and recipes.

## Tech Stack

- **Backend**: Manifest (handling database, API, authentication, file storage, and business logic).
- **Frontend**: React (Vite)
- **Styling**: Tailwind CSS
- **SDK**: `@mnfst/sdk` for all frontend-backend communication.

## Getting Started

### Prerequisites

- Node.js and npm/yarn installed.
- A running Manifest backend instance.

### Local Development

1.  **Clone the repository**:
    ```bash
    git clone <repository-url>
    ```

2.  **Install dependencies**:
    ```bash
    cd food-app
    npm install
    ```

3.  **Configure Environment**:
    The `src/constants.js` file is configured automatically when deployed. For local development, you would need to point `BACKEND_URL` to your local Manifest instance.

4.  **Run the development server**:
    ```bash
    npm run dev
    ```
    The application will be available at `http://localhost:5173`.

### Accessing the Admin Panel

The Manifest backend automatically generates a full-featured admin panel.

- **URL**: `[Your Backend URL]/admin`
- **Admin Email**: `admin@manifest.build`
- **Admin Password**: `admin`
