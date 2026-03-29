# MediWatch GUI

A React-based clinical portal for the [MediWatch](https://github.com/Keshab84/mediwatch) ML system. Submit patient data through a structured form and receive real-time 30-day hospital readmission risk predictions powered by an XGBoost model.

---

## Screenshots

| Patient Form | Risk Result |
|---|---|
| Seven-section patient input form with live API health indicator | Animated probability bar, risk badge (Low / Medium / High), and evidence-based clinical guidance |

---

## Features

- **Live API health banner** — shows green/yellow/red based on connection to the MediWatch backend on startup
- **Full patient form** — covers all 24 clinical fields: demographics, admission details, hospital stay, prior utilisation, diagnoses (ICD-9), lab results, and medications
- **Animated result card** — risk level badge, probability percentage bar, key statistics, and actionable clinical notes
- **Responsive layout** — side-by-side form + result panel on desktop, stacked on mobile
- **Reset** — clears form and result with one click

---

## Prerequisites

| Tool | Version |
|---|---|
| Node.js | 18 or later |
| npm | 9 or later |
| [MediWatch API](https://github.com/Keshab84/mediwatch) | running on port 8001 |

---

## Quick Start

### 1 — Start the MediWatch backend

```bash
cd path/to/MediWatch
python -m uvicorn src.api.main:app --port 8001
```

The API must be reachable at `http://localhost:8001` before launching the frontend.

### 2 — Install and run the frontend

```bash
git clone https://github.com/Keshab84/mediwatch-gui.git
cd mediwatch-gui
npm install
npm start
```

The app opens automatically at **http://localhost:3000**.

---

## Environment Variables

Copy `.env.example` to `.env` and adjust if your backend runs on a different host/port:

```bash
cp .env.example .env
```

| Variable | Default | Description |
|---|---|---|
| `REACT_APP_API_URL` | `http://localhost:8001` | Base URL of the MediWatch FastAPI backend |

> During local development the `proxy` field in `package.json` forwards API calls automatically, so the `.env` variable is only needed for production builds.

---

## Project Structure

```
mediwatch-gui/
├── public/
│   └── index.html          # HTML shell
├── src/
│   ├── api/
│   │   └── predict.js      # Axios calls to /predict and /health
│   ├── components/
│   │   ├── PatientForm.js  # 7-section patient input form
│   │   └── ResultCard.js   # Risk result display
│   ├── styles/
│   │   └── App.css         # All styling
│   ├── App.js              # Root layout
│   └── index.js            # React entry point
├── .env.example
├── .gitignore
└── package.json
```

---

## API Contract

The form submits a `POST /predict` request to the MediWatch backend.

**Request body (`application/json`):**

```json
{
  "age": "[60-70)",
  "gender": "Female",
  "admission_type_id": 1,
  "discharge_disposition_id": 1,
  "admission_source_id": 7,
  "time_in_hospital": 5,
  "num_lab_procedures": 45,
  "num_procedures": 2,
  "num_medications": 18,
  "number_outpatient": 0,
  "number_emergency": 0,
  "number_inpatient": 0,
  "number_diagnoses": 9,
  "diag_1": "250.01",
  "diag_2": null,
  "diag_3": null,
  "max_glu_serum": "None",
  "A1Cresult": "None",
  "change": "No",
  "diabetesMed": "Yes",
  "insulin": "No",
  "metformin": "No"
}
```

**Response:**

```json
{
  "readmitted_within_30_days": false,
  "probability": 0.23,
  "risk_level": "Low",
  "model_version": "1.0.0"
}
```

---

## Production Build

```bash
npm run build
```

Static files are output to `build/`. Serve with any static host (Nginx, GitHub Pages, Vercel, AWS S3 + CloudFront, etc.).

For non-local deployments set `REACT_APP_API_URL` in your CI/CD environment to point to the deployed MediWatch API.

---

## Related Repositories

- **[mediwatch](https://github.com/Keshab84/mediwatch)** — FastAPI backend, XGBoost model training, MLflow tracking, drift monitoring

---

## License

MIT
