# Catalift Mentor Matcher

A React web app that helps compare mentee profiles with mentor profiles and surfaces the best mentor matches.

The current version includes:
- A home screen for mentor/mentee document upload flow (UI scaffold)
- A results page with top mentor matches and match scores
- Similar peers section
- Attribute comparison panel between mentee and top mentor match
- Visual charts powered by Chart.js
- A chatbot widget in the app shell

## Tech Stack

- React 19
- Create React App (react-scripts 5)
- Chart.js + react-chartjs-2
- Testing Library + Jest DOM

## Project Structure

```
catalift-mentor-matcher/
	public/
	src/
		components/
			AttributeComparison.js
			Chatbot.js
			Header.js
			MentorCard.js
			PeerCard.js
			Visualizations.js
		pages/
			HomePage.js
			ResultsPage.js
		mockData.js
		App.js
```

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Run the app locally

```bash
npm start
```

Open http://localhost:3000 in your browser.

## Available Scripts

- `npm start` - Run the app in development mode
- `npm test` - Launch tests in watch mode
- `npm run build` - Create a production build in the build/ folder
- `npm run eject` - Eject CRA config (irreversible)

## Data Source (Current)

The UI currently renders with local mock data from `src/mockData.js`.

If you later connect real parsing/matching APIs, this is the main file to replace with backend-driven data fetching.

## Git and Push Guidance

This repository now includes a practical `.gitignore` so only source and config files are pushed.

Ignored items include:
- dependencies (`node_modules/`)
- build output (`build/`)
- local env files (`.env*`, except `.env.example`)
- logs and caches
- local editor/system files

## Future Improvements

- Connect real PDF parsing for mentor/mentee profiles
- Add API-backed ranking and recommendation logic
- Persist chat history and match sessions
- Add authentication and user dashboard

## License

Add your preferred license here (for example, MIT).
