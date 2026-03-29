import React, { useState } from 'react';
import PatientForm from './components/PatientForm';
import ResultCard from './components/ResultCard';
import './styles/App.css';

export default function App() {
  const [result, setResult] = useState(null);

  return (
    <div className="app-container">
      <header className="app-header">
        <div className="app-header-inner">
          <span className="app-logo">🏥</span>
          <div>
            <h1>MediWatch</h1>
            <p>30-Day Hospital Readmission Risk Predictor for Diabetic Patients</p>
          </div>
        </div>
      </header>

      <main className="app-main">
        <div className="form-area">
          <PatientForm onResult={setResult} />
        </div>
        {result && (
          <div className="result-area">
            <ResultCard result={result} />
          </div>
        )}
      </main>

      <footer className="app-footer">
        MediWatch v1.0 — For clinical decision support only. Not a substitute for professional medical advice.
      </footer>
    </div>
  );
}
