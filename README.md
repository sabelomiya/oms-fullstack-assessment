OMS Fullstack Assessment – Image and/or Document Processor
Overview

This project is a full-stack application that allows users to upload an iamges and documents (PDF or image).
The system extracts text from the document, calculates the user's age, and returns the extracted information.

The application consists of:

Frontend: Next.js

Backend: Express.js (Node.js)

File Upload: Multer

OCR Processing: Tesseract.js

Features

Upload PDF or image documents

Extract text from documents using OCR

Automatically calculate age from the extracted date of birth

Display extracted text and calculated age in the UI

Simple and responsive user interface

Project Structure
oms-fullstack-assessment
│
├── oms-backend
│   ├── uploads/           # Uploaded documents
│   ├── index.js           # Express server
│   ├── package.json
│
├── oms-frontend
│   ├── components/
│   │   └── UploadForm.js
│   ├── pages/
│   │   └── index.js
│   ├── package.json
│
└── README.md
Installation and Setup
1. Clone the repository
git clone https://github.com/sabelomiya/oms-fullstack-assessment.git
cd oms-fullstack-assessment
Backend Setup

Navigate to the backend folder:

cd oms-backend

Install dependencies:

npm install

Start the server:

node index.js

The backend server will run at:

http://localhost:5000
Frontend Setup

Open a new terminal and navigate to the frontend folder:

cd oms-frontend

Install dependencies:

npm install

Start the development server:

npm run dev

The frontend will run at:

http://localhost:3000
How to Use the Application

Open the frontend in your browser

Upload an image or document (PDF or image)

Click Upload

The system will:

Extract text from the document

Identify the date of birth

Calculate the user's age

The extracted data will be displayed on the screen

Technologies Used

Frontend

Next.js

React

Backend

Node.js

Express.js

File Processing

Multer

Tesseract.js

Assumptions

The uploaded file contains a date of birth.

OCR extraction accuracy depends on the quality of the uploaded document.

Future Improvements

Improve OCR accuracy

Add document validation

Support more document formats

Store extracted data in a database

Deploy the application to the cloud

Author

Sabelo Miya