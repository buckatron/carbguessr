# CarbGuessr

Single-player web app for testing carb-guessing game mechanics: React + Vite frontend, FastAPI backend.

## Prerequisites

- Python 3.11+ recommended
- Node.js 18+ and npm

## Backend (FastAPI)

From the project root:

```bash
cd backend
python -m venv .venv
```

The venv folder is **`backend\.venv`**, not `.venv` at the repo root. Stay in the `backend` folder for the next steps.

Activate the virtual environment (**Windows PowerShell** — use `Activate.ps1`, not `activate`):

```powershell
cd backend
.\.venv\Scripts\Activate.ps1
```

If PowerShell says the script cannot be loaded because running scripts is disabled, run once (your user only):

```powershell
Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned
```

**Command Prompt (`cmd.exe`)** instead of PowerShell:

```bat
cd backend
.venv\Scripts\activate.bat
```

Install dependencies and run the API (default **port 8080** avoids a common Windows issue):

```bash
pip install -r requirements.txt
python -m uvicorn main:app --reload --port 8080
```

Use **`python -m uvicorn`** (not the bare `uvicorn` command). On Windows the `uvicorn.exe` shim is often installed under Python’s `Scripts` folder, which is not on your `PATH`, so PowerShell reports “uvicorn is not recognized.” Running it as a module always uses the same Python environment where you ran `pip install`.

### `WinError 10013` / “access forbidden” when binding the port

On Windows, **port 8000** (and other ranges) is sometimes reserved by Hyper-V, WSL, or Docker. Binding there fails with `WinError 10013`. Use another port, for example **8080** (as above), or pick any free port and set `frontend/.env` to match, e.g. `VITE_API_URL=http://localhost:9000`.

To see reserved ranges (optional): run PowerShell as Administrator and use  
`netsh interface ipv4 show excludedportrange protocol=tcp`

The API serves `GET /round`, `POST /guess`, and `GET /summary`. Session state is kept in memory only.

## Frontend (Vite + React)

Set the API base URL in `frontend/.env` (not committed if you prefer—copy from `frontend/.env.example`):

```env
VITE_API_URL=http://localhost:8080
```

The app reads the base URL from `import.meta.env.VITE_API_URL` so it is never hardcoded in source.

Then:

```bash
cd frontend
npm install
npm run dev
```

Vite serves the UI at [http://localhost:5173](http://localhost:5173).

## Notes

- There is no authentication, database, or leaderboard.
- Start the backend before playing so round and guess requests succeed.
