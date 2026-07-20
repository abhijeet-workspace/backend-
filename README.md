# Device Info Test Backend

A minimal, lightweight Node.js Express server designed to act as a mock/test utility backend for tracking and logging device information.

## Purpose

This project serves as a **test backend** for other client repositories, such as:
* [flutter_bloc_clean_architecture](https://github.com/avi/flutter_bloc_clean_architecture) (or your local workspace version)

It provides quick, standard API endpoints to test features like telemetry, analytics, device logging, or registration without needing a complex production setup.

---

## Features

- **Express.js API**: Minimal setup with fast JSON body parsing.
- **CORS Enabled**: Configured to allow cross-origin requests, making it easy to test with web, desktop, and mobile/emulator clients.
- **Validation**: Basic validation for required fields on incoming payloads.

---

## API Documentation

### POST `/api/device/info`

Receives device information payload and echoes it back with a timestamp.

#### Request Headers
- `Content-Type: application/json`

#### Required JSON Request Body Fields
| Field | Type | Description |
| :--- | :--- | :--- |
| `deviceId` | `String` | Unique identifier for the device |
| `deviceName` | `String` | Human-readable name of the device (e.g., iPhone 15, Pixel 8) |
| `deviceType` | `String` | Type of device (e.g., iOS, Android, Web) |

#### Optional JSON Request Body Fields
Additional details are allowed and echoed back (e.g., `osVersion`, `timeZone`, `ipAddress`, `appName`, `packageName`, `appVersion`, `buildNumber`).

*Example Payload:*
```json
{
  "deviceId": "uuid-12345",
  "deviceName": "Pixel 8 Pro",
  "deviceType": "Android",
  "osVersion": "14",
  "timeZone": "GMT+5:30",
  "ipAddress": "192.168.1.10",
  "appName": "Flutter Clean App",
  "packageName": "com.example.cleanarch",
  "appVersion": "1.0.0",
  "buildNumber": "1"
}
```

#### Responses

- **`200 OK`** (Valid Payload):
  ```json
  {
    "success": true,
    "message": "Device info received successfully",
    "data": {
      "deviceId": "uuid-12345",
      "deviceName": "Pixel 8 Pro",
      "deviceType": "Android",
      "osVersion": "14",
      "timeZone": "GMT+5:30",
      "ipAddress": "192.168.1.10",
      "appName": "Flutter Clean App",
      "packageName": "com.example.cleanarch",
      "appVersion": "1.0.0",
      "buildNumber": "1",
      "receivedAt": "2026-07-20T16:24:00.000Z"
    }
  }
  ```

- **`400 Bad Request`** (Missing Required Fields):
  ```json
  {
    "success": false,
    "message": "Missing required device identification fields (deviceId, deviceName, deviceType)."
  }
  ```

---

## Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) (v16+ recommended)
- npm or yarn

### Installation
Clone or navigate to the directory and run:
```bash
npm install
```

### Running the Server

#### Production mode
```bash
npm start
```

#### Development mode (with live reload via nodemon)
```bash
npm run dev
```

The server runs by default on `http://localhost:3000`.
