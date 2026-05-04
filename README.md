# CodeCritic — AI PR Reviewer

CodeCritic is an AI-powered code analysis tool that acts as a senior engineer reviewing your pull requests. It analyzes code diffs for bugs, security vulnerabilities, performance issues, and maintainability concerns.

## Features

- **Paste Diff Analysis**: Instantly review code by pasting a git diff.
- **Senior Engineer Feedback**: Get high-quality, actionable suggestions and code examples.
- **Structured Reports**: Issues are categorized by severity (Critical, High, Medium, Low) and type.
- **Modern Dashboard**: Beautiful UI with glassmorphism and real-time analysis visualization.
- **Monaco Editor**: Integrated professional-grade code editor for diff input.

## Tech Stack

- **Frontend**: React, Tailwind CSS, Framer Motion, Monaco Editor, Axios
- **Backend**: Node.js, Express, OpenAI API, Zod (Validation)

## Setup

### Backend

1. Navigate to `backend/`
2. Install dependencies: `npm install`
3. Create a `.env` file with your `OPENAI_API_KEY`:
   ```env
   PORT=5000
   OPENAI_API_KEY=your_api_key
   NODE_ENV=development
   ```
4. Start the server: `npm run dev`

### Frontend

1. Navigate to `frontend/`
2. Install dependencies: `npm install`
3. Start the dev server: `npm run dev`

## Usage

1. Paste a git diff into the editor (e.g., `git diff master...feature`).
2. Select the programming language.
3. Click "Run AI Review".
4. Review the generated issues, risk score, and final recommendation.
