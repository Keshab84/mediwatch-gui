import React from 'react';

const RISK_CONFIG = {
  Low:    { bg: '#d4edda', border: '#28a745', text: '#155724', icon: '✅', bar: '#28a745' },
  Medium: { bg: '#fff3cd', border: '#ffc107', text: '#856404', icon: '⚠️', bar: '#ffc107' },
  High:   { bg: '#f8d7da', border: '#dc3545', text: '#721c24', icon: '🚨', bar: '#dc3545' },
};

const RISK_ADVICE = {
  Low:    'Low readmission risk. Standard discharge planning is appropriate.',
  Medium: 'Moderate risk detected. Consider scheduling a follow-up within 14 days.',
  High:   'High readmission risk. Recommend follow-up within 7 days and care coordination.',
};

export default function ResultCard({ result }) {
  const cfg = RISK_CONFIG[result.risk_level];
  const pct = (result.probability * 100).toFixed(1);

  return (
    <div style={{
      border: `2px solid ${cfg.border}`,
      backgroundColor: cfg.bg,
      color: cfg.text,
      borderRadius: '10px',
      padding: '1.5rem',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
        <span style={{ fontSize: '2.2rem' }}>{cfg.icon}</span>
        <div>
          <h2 style={{ margin: 0, fontSize: '1.5rem' }}>{result.risk_level} Risk</h2>
          <p style={{ margin: 0, fontSize: '0.85rem', opacity: 0.75 }}>Prediction Result</p>
        </div>
      </div>

      {/* Probability bar */}
      <div style={{ marginBottom: '1.25rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px', fontSize: '0.875rem' }}>
          <span>Readmission Probability</span>
          <strong>{pct}%</strong>
        </div>
        <div style={{ background: 'rgba(255,255,255,0.6)', borderRadius: '99px', height: '12px', border: `1px solid ${cfg.border}` }}>
          <div style={{
            width: `${pct}%`,
            backgroundColor: cfg.bar,
            height: '100%',
            borderRadius: '99px',
            transition: 'width 0.5s ease',
          }} />
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.72rem', marginTop: '3px', opacity: 0.65 }}>
          <span>0%</span><span>50%</span><span>100%</span>
        </div>
      </div>

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem', marginBottom: '1rem' }}>
        <StatBox label="Readmitted < 30 days" value={result.readmitted_within_30_days ? 'Yes' : 'No'} />
        <StatBox label="Model Version"         value={result.model_version.slice(0, 8) + '…'} />
      </div>

      {/* Clinical advice */}
      <div style={{
        backgroundColor: 'rgba(255,255,255,0.5)',
        borderRadius: '6px',
        padding: '0.75rem 1rem',
        fontSize: '0.875rem',
        borderLeft: `4px solid ${cfg.border}`,
      }}>
        <strong>Clinical Guidance: </strong>{RISK_ADVICE[result.risk_level]}
      </div>
    </div>
  );
}

function StatBox({ label, value }) {
  return (
    <div style={{
      backgroundColor: 'rgba(255,255,255,0.5)',
      borderRadius: '6px',
      padding: '0.6rem 0.8rem',
    }}>
      <div style={{ fontSize: '0.72rem', textTransform: 'uppercase', opacity: 0.7, marginBottom: '2px' }}>
        {label}
      </div>
      <div style={{ fontWeight: 'bold', fontSize: '1rem' }}>{value}</div>
    </div>
  );
}
