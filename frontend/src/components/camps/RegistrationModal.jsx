import React, { useState, useRef } from 'react';
import api from '../../services/api';
import { Button, Modal } from '../ui';
import { useToast } from '../../context/ToastContext';
import styles from './RegistrationModal.module.css';

const QUESTIONS = [
  { key: 'weight_over_45', label: 'Is your weight over 45 kg?' },
  { key: 'already_donated', label: 'Have you already donated blood before?' },
  { key: 'major_surgery', label: 'Have you had any major surgery in the last six months?' },
  { key: 'on_medication', label: 'Are you currently on any medication (today or regular)?' },
  { key: 'tattoo_piercing', label: 'Have you had a tattoo or piercing in the last 12 months?' },
  { key: 'consumed_alcohol', label: 'Have you consumed alcohol in the last 24 hours?' },
  { key: 'dental_work', label: 'Have you had any dental work in the last 3 days?' },
  { key: 'pregnant_breastfeeding', label: 'Are you pregnant, breastfeeding, or on your periods?' },
  { key: 'history_disease', label: 'Do you have a history of Diabetes, BP, Heart disease, Epilepsy, Hepatitis, or HIV?' },
];

const RegistrationModal = ({ camp, onClose, onSuccess }) => {
  const toast = useToast();
  const [formData, setFormData] = useState({
    weight_over_45: null, already_donated: null, major_surgery: null, on_medication: null,
    tattoo_piercing: null, consumed_alcohol: null, dental_work: null,
    pregnant_breastfeeding: null, history_disease: null,
  });
  const [showErrors, setShowErrors] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const firstInputs = useRef({});

  const answered = Object.values(formData).filter(v => v !== null).length;

  const handleOptionChange = (key, value) => setFormData(prev => ({ ...prev, [key]: value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    const firstMissing = QUESTIONS.find(q => formData[q.key] === null);
    if (firstMissing) {
      setShowErrors(true);
      firstInputs.current[firstMissing.key]?.focus();
      return;
    }
    setIsSubmitting(true);
    try {
      const res = await api.post(`/camps/${camp.id}/register`, formData);
      toast.success(res.data.message, 'Submitted!');
      if (onSuccess) onSuccess();
      onClose();
    } catch (err) {
      toast.error(err.response?.data?.message || err.message, 'Registration failed');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Modal title={`Register for ${camp.title}`} onClose={onClose}
      footer={<>
        <Button variant="secondary" onClick={onClose}>Cancel</Button>
        <Button type="submit" form="camp-registration-form" loading={isSubmitting}>
          {isSubmitting ? 'Submitting...' : 'Submit registration'}
        </Button>
      </>}>
      <p className={styles.intro}>
        Please answer the eligibility questions honestly. Your answers help keep both donor and recipient safe.
      </p>
      <p className={styles.progress} aria-live="polite">{answered} of {QUESTIONS.length} answered</p>
      <form id="camp-registration-form" onSubmit={handleSubmit} noValidate className={styles.form}>
        {QUESTIONS.map((q, i) => {
          const missing = showErrors && formData[q.key] === null;
          const errId = `err-${q.key}`;
          return (
            <fieldset key={q.key} className={`${styles.q} ${missing ? styles.invalid : ''}`}
              aria-describedby={missing ? errId : undefined}>
              <legend className={styles.legend}>{i + 1}. {q.label}</legend>
              <div className={styles.seg}>
                {[[true, 'Yes'], [false, 'No']].map(([val, text], idx) => (
                  <label key={text} className={styles.opt}>
                    <input type="radio" name={q.key} className={styles.radio}
                      ref={idx === 0 ? (el => { firstInputs.current[q.key] = el; }) : undefined}
                      checked={formData[q.key] === val}
                      onChange={() => handleOptionChange(q.key, val)} />
                    <span className={styles.optText}>{text}</span>
                  </label>
                ))}
              </div>
              {missing && <p id={errId} className={styles.error} role="alert">Please answer this question.</p>}
            </fieldset>
          );
        })}
      </form>
    </Modal>
  );
};

export default RegistrationModal;
