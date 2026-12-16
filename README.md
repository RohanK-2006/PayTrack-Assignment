# PayTracker – Payment Activity Tracker

PayTracker is a React Native application that allows users to track payment activity. Users can view the total payment amount, see recent payment records, and add new payments through a simple interface.

The application uses a Node.js and Express backend to manage payment records through REST APIs.

Deployment: The backend is deployed on Render, so the submitted APK is configured to communicate with the hosted backend and does not require a locally running backend server. However, if you wish to run locally then the steps are provided below.

Backend URL: https://paytrack-assignment.onrender.com

## Technologies Used

**Frontend**
- React Native CLI
- TypeScript
- NativeWind
- Redux Toolkit
- RTK Query
- React Navigation

**Backend**
- Node.js
- Express.js
- TypeScript

## Setup Instructions

### Backend Setup

1. Navigate to the backend directory:

   ```bash
   cd backend
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the backend server:

   ```bash
   npm run dev
   ```

The backend runs on `http://localhost:5000`.

### Frontend Setup

1. Open another terminal and navigate to the frontend directory:

   ```bash
   cd frontend
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Open `scripts/utils/constants.tsx` and update the backend API URL.

   - For local development, use your computer's local IPv4 address, for example `http://192.168.1.5:5000`.
   - For the deployed application, use your Render backend's HTTPS URL.

   When using a local IP address, make sure your Android device and computer are connected to the same Wi-Fi network.

4. Start the Metro server:

   ```bash
   npm start
   ```

5. Open another terminal in the frontend directory and run:

   ```bash
   npm run android
   ```

For a physical Android device connected through USB, run the following command if required:

```bash
adb reverse tcp:8081 tcp:8081
```

### Generate Release APK

From the frontend directory, navigate to the Android folder:

```bash
cd android
```

Clean the previous build:

```bash
.\gradlew.bat clean
```

Generate the release APK:

```bash
.\gradlew.bat assembleRelease
```

The generated APK will be available at:

`android/app/build/outputs/apk/release/app-release.apk`

## API Endpoints

The backend provides the following REST API endpoints:

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Checks whether the backend server is running. |
| GET | `/payments` | Retrieves all payment records and the total payment amount. |
| POST | `/payments` | Adds a new payment record. |

The POST endpoint validates the recipient, amount, and description. All fields are required, and the amount must be a valid positive number.
