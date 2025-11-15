# Smart Health Tracker

A full-stack web application for tracking health metrics including weight, heart rate, blood pressure, steps, calories, sleep hours, and mood.

## Tech Stack

- **Frontend**: React, Tailwind CSS, HTML, CSS
- **Backend**: Node.js, Express.js
- **Database**: MongoDB

## Features

- 📊 Dashboard with overview statistics
- ➕ Add health records with multiple metrics
- 📝 View and manage all health records
- 📈 Statistics and analytics
- 🎨 Modern, responsive UI with Tailwind CSS

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas)
- npm or yarn

## Installation

### 1. Clone or navigate to the project directory

```bash
cd Internship_project
```

### 2. Install Backend Dependencies

```bash
cd backend
npm install
```

### 3. Install Frontend Dependencies

```bash
cd ../frontend
npm install
```

### 4. Configure Environment Variables

#### Backend (.env file)

Create a `.env` file in the `backend` directory:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/healthtracker
```

For MongoDB Atlas, use:
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/healthtracker
```

#### Frontend (.env file)

Create a `.env` file in the `frontend` directory (optional, defaults to localhost:5000):

```env
REACT_APP_API_URL=http://localhost:5000/api
```

## Running the Application

### 1. Start MongoDB

Make sure MongoDB is running on your system. If using a local installation:

```bash
# Windows (if MongoDB is installed as a service, it should start automatically)
# Or start MongoDB service manually

# Linux/Mac
mongod
```

### 2. Start the Backend Server

```bash
cd backend
npm start
# or for development with auto-reload:
npm run dev
```

The backend server will run on `http://localhost:5000`

### 3. Start the Frontend Development Server

Open a new terminal:

```bash
cd frontend
npm start
```

The frontend will open in your browser at `http://localhost:3000`

## Project Structure

```
Internship_project/
├── backend/
│   ├── server.js          # Express server and API routes
│   ├── package.json       # Backend dependencies
│   └── .env              # Backend environment variables
├── frontend/
│   ├── public/
│   │   └── index.html    # HTML template
│   ├── src/
│   │   ├── App.js        # Main React component
│   │   ├── index.js      # React entry point
│   │   ├── index.css     # Global styles with Tailwind
│   │   └── components/
│   │       ├── Dashboard.js    # Dashboard component
│   │       ├── HealthForm.js   # Form for adding/editing records
│   │       ├── HealthList.js   # List of all records
│   │       └── Stats.js        # Statistics component
│   ├── package.json      # Frontend dependencies
│   ├── tailwind.config.js # Tailwind configuration
│   └── postcss.config.js  # PostCSS configuration
└── README.md             # This file
```

## API Endpoints

- `GET /api/health` - Get all health records
- `GET /api/health/:id` - Get a specific health record
- `POST /api/health` - Create a new health record
- `PUT /api/health/:id` - Update a health record
- `DELETE /api/health/:id` - Delete a health record
- `GET /api/health/stats/summary` - Get summary statistics

## Usage

1. **Dashboard**: View overview statistics and recent records
2. **Add Record**: Fill in health metrics for a specific date
3. **All Records**: View, edit, or delete all your health records
4. **Statistics**: See detailed analytics and trends

## Health Metrics Tracked

- Weight (kg)
- Blood Pressure (systolic/diastolic)
- Heart Rate (bpm)
- Steps
- Calories
- Sleep Hours
- Mood (excellent, good, okay, poor, terrible)
- Notes

## Development

- Backend uses Express.js with MongoDB via Mongoose
- Frontend uses React with functional components and hooks
- Styling done with Tailwind CSS utility classes
- CORS enabled for frontend-backend communication

## License

ISC

