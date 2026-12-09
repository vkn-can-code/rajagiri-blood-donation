// This file is src/pages/public/RequestResponse.jsx

import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { getAllOpenRequests, submitResponse } from '../../services/publicService';
import styles from './RequestResponse.module.css';
import { MapPin, ExternalLink } from 'lucide-react';
import { Button, Card, Field, ErrorState, Skeleton } from '../../components/ui';
import { useToast } from '../../context/ToastContext';

const RequestResponse = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const toast = useToast();

  const [request, setRequest] = useState(null);
  const [isPageLoading, setIsPageLoading] = useState(true);

  // Form State
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Checklist State
  const [checks, setChecks] = useState({
    age: false,
    weight: false,
    health: false,
    // surgery - Removed (Merged into dental or removed)
    // tattoo - Removed
    dental: false,    // New
    thyroid: false,   // New
    antibiotics: false, // New
    periods: false,   // New
    substances: false // New (Alk/Smoke/Drugs)
  });

  const allChecksPassed = Object.values(checks).every(Boolean);

  // Fetch request details on mount
  useEffect(() => {
    const loadRequest = async () => {
      try {
        // Since we don't have a single get-by-id endpoint publicly exposed yet, 
        // we fetch all open and find the one we need. 
        // (In production, a specific endpoint /api/requests/:id is better)
        const allRequests = await getAllOpenRequests();
        const found = allRequests.find(r => r.id.toString() === id);

        if (found) {
          setRequest(found);
        } else {
          setError("Request not found or has been closed.");
        }
      } catch (err) {
        setError("Failed to load request details.");
      } finally {
        setIsPageLoading(false);
      }
    };
    loadRequest();
  }, [id]);

  const handleCheck = (field) => {
    setChecks(prev => ({ ...prev, [field]: !prev[field] }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!allChecksPassed) return;

    setIsSubmitting(true);
    setError('');

    try {
      await submitResponse(id, message);
      toast.success('Your response has been recorded. A volunteer will contact you.', 'Thank you!');
      navigate('/dashboard');
    } catch (err) {
      setError(err.message || "Failed to submit response.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isPageLoading) {
    return (
      <div className={styles.page} aria-busy="true">
        <Card className={styles.stack}><Skeleton width={80} height={40} /><Skeleton height={20} /><Skeleton height={20} /></Card>
      </div>
    );
  }

  if (!request && !isPageLoading) {
    return (
      <div className={styles.page}>
        <ErrorState message="Request not found or expired." />
      </div>
    );
  }

  // --- Compatibility Check ---
  let isCompatible = true;
  let compatibilityMessage = '';

  if (request && user) {
    if (!user.blood_group) {
      isCompatible = false;
      compatibilityMessage = 'Please update your blood group in your profile before volunteering.';
    } else {
      const donorBg = user.blood_group;
      const patientBg = request.required_blood_group;
      const compatibility = {
        'A+': ['A+', 'AB+'],
        'A-': ['A-', 'A+', 'AB-', 'AB+'],
        'B+': ['B+', 'AB+'],
        'B-': ['B-', 'B+', 'AB-', 'AB+'],
        'AB+': ['AB+'],
        'AB-': ['AB-', 'AB+'],
        'O+': ['O+', 'A+', 'B+', 'AB+'],
        'O-': ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-']
      };
      
      if (!compatibility[donorBg] || !compatibility[donorBg].includes(patientBg)) {
        isCompatible = false;
        compatibilityMessage = `Your blood group (${donorBg}) is not compatible with the requested blood group (${patientBg}).`;
      }
    }
  }

  return (
    <div className={styles.page}>
      <h1 className={styles.title}>Respond to request</h1>

      <Card className={styles.summary} as="section" aria-label="Request summary">
        <div className={styles.summaryTop}>
          <span className={styles.bloodBadge} aria-label={`Blood group ${request.required_blood_group}`}>{request.required_blood_group}</span>
          <div>
            <h2 className={styles.hospital}>{request.hospital_name}</h2>
            <p className={styles.units}>{request.units_required} {Number(request.units_required) === 1 ? 'unit' : 'units'} needed</p>
          </div>
        </div>
        <dl className={styles.details}>
          <div><dt>Patient</dt><dd>{request.patient_name}</dd></div>
        </dl>
        {request.google_maps_link && (
          <a className={styles.mapLink} href={request.google_maps_link} target="_blank" rel="noopener noreferrer">
            <MapPin size={18} aria-hidden="true" />Open in Google Maps<ExternalLink size={14} aria-hidden="true" />
            <span className="sr-only"> (opens in new tab)</span>
          </a>
        )}
      </Card>

      <Card className={styles.stack} as="section" aria-label="Volunteer form">
        <h2 className={styles.formTitle}>I can help</h2>
        <p className={styles.formSub}>Thank you for stepping up. Please confirm your eligibility before volunteering.</p>

        {error && <ErrorState message={error} />}
        {!isCompatible && <ErrorState message={compatibilityMessage} />}

        <form onSubmit={handleSubmit} className={styles.form}>
          <fieldset className={styles.checklist}>
            <legend className={styles.legend}>Eligibility check</legend>
            <label className={styles.checkItem}>
              <input type="checkbox" checked={checks.age} onChange={() => handleCheck('age')} />
              <span>I am between 18 and 65 years old.</span>
            </label>
            <label className={styles.checkItem}>
              <input type="checkbox" checked={checks.weight} onChange={() => handleCheck('weight')} />
              <span>I weigh at least 45 kg (100 lbs).</span>
            </label>
            <label className={styles.checkItem}>
              <input type="checkbox" checked={checks.health} onChange={() => handleCheck('health')} />
              <span>I am in good health and have no cold/flu/fever.</span>
            </label>
            <label className={styles.checkItem}>
              <input type="checkbox" checked={checks.dental} onChange={() => handleCheck('dental')} />
              <span>No recent dental surgery, root canal, or dengue history.</span>
            </label>
            <label className={styles.checkItem}>
              <input type="checkbox" checked={checks.thyroid} onChange={() => handleCheck('thyroid')} />
              <span>No Thyroid or other significant health issues.</span>
            </label>
            <label className={styles.checkItem}>
              <input type="checkbox" checked={checks.antibiotics} onChange={() => handleCheck('antibiotics')} />
              <span>Have NOT taken Antibiotics in the last 2 weeks.</span>
            </label>
            <label className={styles.checkItem}>
              <input type="checkbox" checked={checks.periods} onChange={() => handleCheck('periods')} />
              <span>Not prohibited due to menstruation (as per local guidelines).</span>
            </label>
            <label className={styles.checkItem}>
              <input type="checkbox" checked={checks.substances} onChange={() => handleCheck('substances')} />
              <span>No smoking, drinking, or recreational drugs in last 48 hrs.</span>
            </label>
          </fieldset>

          <Field as="textarea" rows={3} label="Message (optional)" placeholder="E.g., I can reach the hospital in 30 mins..."
            value={message} onChange={(e) => setMessage(e.target.value)} />

          <Button type="submit" block loading={isSubmitting} disabled={!allChecksPassed || !isCompatible}>
            {isSubmitting ? 'Confirming...' : 'Confirm donation'}
          </Button>
          {!allChecksPassed && <p className={styles.note}>Tick every eligibility box to continue.</p>}
        </form>
      </Card>
    </div>
  );
};

export default RequestResponse;
