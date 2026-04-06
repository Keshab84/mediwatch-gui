import React, { useState, useEffect } from 'react';
import { predictSingle, checkHealth } from '../api/predict';

const DEFAULTS = {
  age: '[60-70)',
  gender: 'Female',
  admission_type_id: 1,
  discharge_disposition_id: 1,
  admission_source_id: 7,
  time_in_hospital: 5,
  num_lab_procedures: 45,
  num_procedures: 2,
  num_medications: 18,
  number_outpatient: 0,
  number_emergency: 0,
  number_inpatient: 0,
  number_diagnoses: 9,
  diag_1: '250.01',
  diag_2: '',
  diag_3: '',
  max_glu_serum: 'None',
  A1Cresult: 'None',
  change: 'No',
  diabetesMed: 'Yes',
  insulin: 'No',
  metformin: 'No',
};

const AGE_OPTIONS = [
  '[0-10)', '[10-20)', '[20-30)', '[30-40)', '[40-50)',
  '[50-60)', '[60-70)', '[70-80)', '[80-90)', '[90-100)',
];

const ADMISSION_TYPES = [
  { value: 1, label: '1 — Emergency' },
  { value: 2, label: '2 — Urgent' },
  { value: 3, label: '3 — Elective' },
  { value: 4, label: '4 — Newborn' },
  { value: 5, label: '5 — Other' },
  { value: 6, label: '6 — Other' },
  { value: 7, label: '7 — Trauma Center' },
  { value: 8, label: '8 — Not Available' },
];

const DISCHARGE_DISPOSITIONS = [
  { value: 1,  label: '1 — Discharged to home / self-care' },
  { value: 2,  label: '2 — Transferred to another short-term hospital' },
  { value: 3,  label: '3 — Skilled nursing facility (SNF)' },
  { value: 4,  label: '4 — Intermediate care facility (ICF)' },
  { value: 5,  label: '5 — Another type of inpatient care institution' },
  { value: 6,  label: '6 — Home with home health service' },
  { value: 7,  label: '7 — Left against medical advice (AMA)' },
  { value: 8,  label: '8 — Home with home IV provider' },
  { value: 9,  label: '9 — Admitted as inpatient to this hospital' },
  { value: 10, label: '10 — Neonate – transferred to chronic care facility' },
  { value: 11, label: '11 — Expired' },
  { value: 12, label: '12 — Still patient' },
  { value: 13, label: '13 — Hospice / home' },
  { value: 14, label: '14 — Hospice / medical facility' },
  { value: 15, label: '15 — Swing bed' },
  { value: 16, label: '16 — Rehabilitation facility / distinct part unit' },
  { value: 17, label: '17 — Long-term care hospital' },
  { value: 18, label: '18 — Transfer within this institution' },
  { value: 19, label: '19 — Expired at home (Medicaid hospice)' },
  { value: 20, label: '20 — Expired in medical facility (Medicaid hospice)' },
  { value: 21, label: '21 — Expired — place unknown (Medicaid hospice)' },
  { value: 22, label: '22 — Discharged / transferred to another rehab facility' },
  { value: 23, label: '23 — Discharged / transferred to long-term acute care (LTAC)' },
  { value: 24, label: '24 — Discharged / transferred to nursing facility — Medicaid' },
  { value: 25, label: '25 — Not mapped' },
  { value: 26, label: '26 — Unknown / invalid' },
  { value: 27, label: '27 — Transferred to federal health care facility' },
  { value: 28, label: '28 — Transferred to psychiatric hospital / unit' },
  { value: 29, label: '29 — Critical access hospital' },
  { value: 30, label: '30 — Another type of health care institution' },
];

const ADMISSION_SOURCES = [
  { value: 1,  label: '1 — Physician referral' },
  { value: 2,  label: '2 — Clinic referral' },
  { value: 3,  label: '3 — HMO referral' },
  { value: 4,  label: '4 — Transfer from a hospital' },
  { value: 5,  label: '5 — Transfer from skilled nursing facility (SNF)' },
  { value: 6,  label: '6 — Transfer from another health care facility' },
  { value: 7,  label: '7 — Emergency room' },
  { value: 8,  label: '8 — Court / law enforcement' },
  { value: 9,  label: '9 — Not available' },
  { value: 10, label: '10 — Transfer from critical access hospital' },
  { value: 11, label: '11 — Normal delivery' },
  { value: 12, label: '12 — Premature delivery' },
  { value: 13, label: '13 — Sick baby' },
  { value: 14, label: '14 — Extramural birth' },
  { value: 15, label: '15 — Not available' },
  { value: 17, label: '17 — NULL' },
  { value: 18, label: '18 — Transfer from another home health agency' },
  { value: 19, label: '19 — Readmission to same home health agency' },
  { value: 20, label: '20 — Not mapped' },
  { value: 21, label: '21 — Unknown / invalid' },
  { value: 22, label: '22 — Transfer from hospital — same institution separate claim' },
  { value: 23, label: '23 — Born inside this hospital' },
  { value: 24, label: '24 — Born outside this hospital' },
  { value: 25, label: '25 — Transfer from ambulatory surgery center' },
  { value: 26, label: '26 — Transfer from hospice' },
];

const ICD9_CODES = [
  { value: '250.00', label: '250.00 — Type 2 diabetes, uncomplicated' },
  { value: '250.01', label: '250.01 — Type 1 diabetes, uncomplicated' },
  { value: '250.02', label: '250.02 — Type 2 diabetes, uncontrolled' },
  { value: '250.80', label: '250.80 — Diabetes with other complications' },
  { value: '401.9',  label: '401.9  — Hypertension, unspecified' },
  { value: '414.01', label: '414.01 — Coronary artery disease' },
  { value: '427.31', label: '427.31 — Atrial fibrillation' },
  { value: '428.0',  label: '428.0  — Congestive heart failure' },
  { value: '486',    label: '486    — Pneumonia' },
  { value: '491.21', label: '491.21 — Obstructive COPD, acute exacerbation' },
  { value: '518.81', label: '518.81 — Acute respiratory failure' },
  { value: '574.10', label: '574.10 — Cholelithiasis' },
  { value: '571.5',  label: '571.5  — Cirrhosis of liver' },
  { value: '584.9',  label: '584.9  — Acute renal failure' },
  { value: '585.9',  label: '585.9  — Chronic kidney disease, unspecified' },
  { value: '820.8',  label: '820.8  — Hip fracture' },
  { value: '850.9',  label: '850.9  — Concussion' },
  { value: 'V58.61', label: 'V58.61 — Insulin pump management' },
  { value: '199.1',  label: '199.1  — Malignant neoplasm, unspecified' },
];

const MED_OPTIONS = ['No', 'Steady', 'Up', 'Down'];

export default function PatientForm({ onResult }) {
  const [form, setForm]           = useState(DEFAULTS);
  const [loading, setLoading]     = useState(false);
  const [error, setError]         = useState(null);
  const [apiStatus, setApiStatus] = useState(null);

  useEffect(() => {
    checkHealth()
      .then(() => setApiStatus('ok'))
      .catch(() => setApiStatus('error'));
  }, []);

  const set = (field) => (e) => {
    const val = e.target.type === 'number' ? Number(e.target.value) : e.target.value;
    setForm((prev) => ({ ...prev, [field]: val }));
  };

  const handleReset = () => {
    setForm(DEFAULTS);
    onResult(null);
    setError(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    onResult(null);
    try {
      const payload = {
        ...form,
        diag_1: form.diag_1 || null,
        diag_2: form.diag_2 || null,
        diag_3: form.diag_3 || null,
      };
      const data = await predictSingle(payload);
      onResult(data);
    } catch (err) {
      const detail = err.response?.data?.detail;
      setError(
        Array.isArray(detail)
          ? detail.map((d) => d.msg).join(', ')
          : (detail ?? 'API error — is the MediWatch server running on port 8001?')
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      {apiStatus === 'error' && (
        <div className="banner banner-warning">
          ⚠ Cannot reach API. Start the backend:{' '}
          <code>python -m uvicorn src.api.main:app --port 8001</code>
        </div>
      )}
      {apiStatus === 'ok' && (
        <div className="banner banner-success">✅ API is online and model is loaded.</div>
      )}

      <form onSubmit={handleSubmit}>

        <Section title="Demographics">
          <Field label="Age Group">
            <select value={form.age} onChange={set('age')}>
              {AGE_OPTIONS.map((a) => <option key={a} value={a}>{a}</option>)}
            </select>
          </Field>
          <Field label="Gender">
            <select value={form.gender} onChange={set('gender')}>
              <option>Male</option>
              <option>Female</option>
              <option value="Unknown/Invalid">Unknown / Invalid</option>
            </select>
          </Field>
        </Section>

        <Section title="Admission Details">
          <Field label="Admission Type">
            <select value={form.admission_type_id} onChange={set('admission_type_id')}>
              {ADMISSION_TYPES.map((t) => (
                <option key={t.value} value={t.value}>{t.label}</option>
              ))}
            </select>
          </Field>
          <Field label="Discharge Disposition (1–30)" hint="1 = Discharged to home" tooltip={DISCHARGE_DISPOSITIONS}>
            <input type="number" min={1} max={30}
              value={form.discharge_disposition_id}
              onChange={set('discharge_disposition_id')} />
          </Field>
          <Field label="Admission Source (1–26)" hint="7 = Emergency room" tooltip={ADMISSION_SOURCES}>
            <input type="number" min={1} max={26}
              value={form.admission_source_id}
              onChange={set('admission_source_id')} />
          </Field>
        </Section>

        <Section title="Hospital Stay">
          <Field label="Days in Hospital">
            <input type="number" min={1} max={14}
              value={form.time_in_hospital} onChange={set('time_in_hospital')} />
          </Field>
          <Field label="Lab Procedures">
            <input type="number" min={0}
              value={form.num_lab_procedures} onChange={set('num_lab_procedures')} />
          </Field>
          <Field label="Procedures (non-lab)">
            <input type="number" min={0}
              value={form.num_procedures} onChange={set('num_procedures')} />
          </Field>
          <Field label="Medications">
            <input type="number" min={0}
              value={form.num_medications} onChange={set('num_medications')} />
          </Field>
        </Section>

        <Section title="Prior Utilisation (Past Year)">
          <Field label="Outpatient Visits">
            <input type="number" min={0}
              value={form.number_outpatient} onChange={set('number_outpatient')} />
          </Field>
          <Field label="Emergency Visits">
            <input type="number" min={0}
              value={form.number_emergency} onChange={set('number_emergency')} />
          </Field>
          <Field label="Inpatient Visits">
            <input type="number" min={0}
              value={form.number_inpatient} onChange={set('number_inpatient')} />
          </Field>
        </Section>

        <Section title="Diagnoses">
          <Field label="Number of Diagnoses (1–16)">
            <input type="number" min={1} max={16}
              value={form.number_diagnoses} onChange={set('number_diagnoses')} />
          </Field>
          <Field label="Primary Diagnosis (ICD-9)" hint="e.g. 250.01 = Diabetes" tooltip={ICD9_CODES}>
            <input type="text" placeholder="e.g. 250.01"
              value={form.diag_1} onChange={set('diag_1')} />
          </Field>
          <Field label="Secondary Diagnosis (ICD-9)" hint="Optional" tooltip={ICD9_CODES}>
            <input type="text" placeholder="optional"
              value={form.diag_2} onChange={set('diag_2')} />
          </Field>
          <Field label="Tertiary Diagnosis (ICD-9)" hint="Optional" tooltip={ICD9_CODES}>
            <input type="text" placeholder="optional"
              value={form.diag_3} onChange={set('diag_3')} />
          </Field>
        </Section>

        <Section title="Lab Results">
          <Field label="Max Glucose Serum">
            <select value={form.max_glu_serum} onChange={set('max_glu_serum')}>
              <option>None</option>
              <option>Norm</option>
              <option value=">200">&gt;200</option>
              <option value=">300">&gt;300</option>
            </select>
          </Field>
          <Field label="HbA1c Result">
            <select value={form.A1Cresult} onChange={set('A1Cresult')}>
              <option>None</option>
              <option>Norm</option>
              <option value=">7">&gt;7</option>
              <option value=">8">&gt;8</option>
            </select>
          </Field>
        </Section>

        <Section title="Medication Management">
          <Field label="Diabetes Med Changed?" hint="Ch = changed this visit">
            <select value={form.change} onChange={set('change')}>
              <option value="No">No</option>
              <option value="Ch">Yes — Changed (Ch)</option>
            </select>
          </Field>
          <Field label="On Diabetes Medication?">
            <select value={form.diabetesMed} onChange={set('diabetesMed')}>
              <option>Yes</option>
              <option>No</option>
            </select>
          </Field>
          <Field label="Insulin">
            <select value={form.insulin} onChange={set('insulin')}>
              {MED_OPTIONS.map((o) => <option key={o}>{o}</option>)}
            </select>
          </Field>
          <Field label="Metformin">
            <select value={form.metformin} onChange={set('metformin')}>
              {MED_OPTIONS.map((o) => <option key={o}>{o}</option>)}
            </select>
          </Field>
        </Section>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading
              ? <><span className="spinner" /> Predicting…</>
              : '🔍 Predict Readmission Risk'}
          </button>
          <button type="button" className="btn btn-secondary"
            onClick={handleReset} disabled={loading}>
            Reset
          </button>
        </div>
      </form>

      {error && (
        <div className="banner banner-error" style={{ marginTop: '1rem' }}>
          ❌ {error}
        </div>
      )}
    </div>
  );
}

function Section({ title, children }) {
  return (
    <fieldset className="form-section">
      <legend className="form-section-legend">{title}</legend>
      <div className="form-grid">{children}</div>
    </fieldset>
  );
}

function Field({ label, hint, tooltip, children }) {
  return (
    <label className="form-field">
      <span className="field-label">
        {label}
        {tooltip && <InfoTooltip items={tooltip} />}
      </span>
      {hint && <span className="field-hint">{hint}</span>}
      <span className="field-input">
        {React.cloneElement(children, { className: 'input-control' })}
      </span>
    </label>
  );
}

function InfoTooltip({ items }) {
  const [visible, setVisible] = useState(false);
  const hideTimer = React.useRef(null);

  const handleEnter = () => {
    clearTimeout(hideTimer.current);
    setVisible(true);
  };

  const handleLeave = () => {
    hideTimer.current = setTimeout(() => setVisible(false), 150);
  };

  return (
    <span
      className="tooltip-wrap"
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
    >
      <span className="tooltip-icon">&#x2139;</span>
      {visible && (
        <div
          className="tooltip-panel"
          onMouseEnter={handleEnter}
          onMouseLeave={handleLeave}
        >
          {items.map((item) => (
            <div key={item.value} className="tooltip-row">{item.label}</div>
          ))}
        </div>
      )}
    </span>
  );
}
