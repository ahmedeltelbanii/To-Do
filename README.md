# To Do

A simple and intuitive task management application built with React and Redux. It allows users to create lists, add tasks, and manage their to-dos with a clean, responsive interface. The application features light and dark modes, task importance sorting, and a mock backend powered by `json-server`.

## Features

-   **List Management**: Create custom to-do lists.
-   **Task Operations**: Add, complete, and delete tasks.
-   **Importance Flagging**: Mark tasks as "important" to add them to a dedicated "Important" list.
-   **Sorting**: Sort tasks within a list by importance.
-   **Theme Switching**: Instantly switch between light and dark themes.
-   **Responsive Design**: A seamless experience across desktop and mobile devices.
-   **State Management**: Centralized state management using Redux.

## Tech Stack

-   **Frontend**: React, React-Redux, React Router
-   **Styling**: Bootstrap, Google Material Icons
-   **API Mocking**: `json-server`
-   **HTTP Client**: `axios`

## Getting Started

To run this project locally, follow these steps.

### Prerequisites

-   Node.js (v14 or later)
-   npm

### Installation

1.  Clone the repository to your local machine:
    ```sh
    git clone https://github.com/ahmedeltelbanii/To-Do.git
    ```

2.  Navigate to the project directory:
    ```sh
    cd To-Do
    ```

3.  Install the required dependencies:
    ```sh
    npm install
    ```

### Running the Application

This project requires two processes to run concurrently: the mock API server and the React development server.

1.  **Start the Mock API Server**:
    In a terminal, run the following command to start the `json-server`, which will serve data from `db.json` on `http://localhost:3000`.

    ```sh
    npm run serve
    ```

2.  **Start the React App**:
    In a separate terminal, run the following command to start the React development server.

    ```sh
    npm start
    ```

    The application will open automatically in your default browser at `http://localhost:3000`. If your `json-server` is running on a different port, the React app will prompt to run on an alternative port (e.g., 3001).

## Available Scripts

-   `npm start`: Runs the app in development mode.
-   `npm run serve`: Starts the `json-server` mock backend.
-   `npm run build`: Builds the app for production into the `build` folder.
-   `npm test`: Launches the test runner in interactive watch mode.
-   `npm run eject`: Ejects the app from Create React App's managed configuration.

## Project Structure

The project is organized into the following main directories:

-   `public/`: Contains the main `index.html` file and static assets.
-   `src/`: Contains the main application source code.
    -   `components/`: Reusable React components like `Task`, `List`, `SideBar`, and `NavBar`.
    -   `pages/`: Page-level components, such as the `Home` page.
    -   `store/`: Redux configuration, including actions, reducers, and the initial state.
-   `db.json`: The file acting as a mock database for `json-server`.