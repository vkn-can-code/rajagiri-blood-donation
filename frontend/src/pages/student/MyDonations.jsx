import React, { useState, useEffect, useCallback, useRef } from 'react';
import { UploadCloud, FileText, X, FileCheck } from 'lucide-react';
import { getMyDonations, uploadDonation } from '../../services/studentService';
import { getAllOpenRequests } from '../../services/publicService';
import { BASE_URL } from '../../services/api';
import { useToast } from '../../context/ToastContext';
import {
  PageHeader, Card, Button, Field, DataTable, StatusBadge, EmptyState, ErrorState, formatDate,
} from '../../components/ui';
import styles from './MyDonations.module.css';

const MAX_MB = 10;
const ACCEPT = 'image/*,.pdf';

const todayStr = () => {
  const d = new Date();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${d.getFullYear()}-${m}-${day}`;
};

const validFile = (f) => {
  if (!f) return '';
  const okType = f.type.startsWith('image/') || f.type === 'application/pdf' || /\.pdf$/i.test(f.name);
  if (!okType) return 'Unsupported file type. Choose an image or a PDF.';
  if (f.size > MAX_MB * 1024 * 1024) return `File is too large. Maximum size is ${MAX_MB} MB.`;
  return '';
};

const MyDonations = () => {
  const toast = useToast();
  const fileRef = useRef(null);
  const formRef = useRef(null);
  const [donations, setDonations] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [formOpen, setFormOpen] = useState(false);
  const [dragOver, setDragOver] = useState(false);

  const [donationDate, setDonationDate] = useState('');
  const [description, setDescription] = useState('');
  const [certificateFile, setCertificateFile] = useState(null);
  const [requests, setRequests] = useState([]);
  const [selectedRequestId, setSelectedRequestId] = useState('');
  const [errors, setErrors] = useState({});

  const fetchDonations = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);
      const data = await getMyDonations();
      setDonations(data);
    } catch (err) {
      setError(err.toString());
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    (async () => {
      try {
        setRequests(await getAllOpenRequests());
      } catch (err) {
        console.error('Failed to load requests', err);
      }
    })();
  }, []);

  useEffect(() => { fetchDonations(); }, [fetchDonations]);

  const pickFile = (f) => {
    setCertificateFile(f || null);
    setErrors((p) => ({ ...p, file: validFile(f) }));
  };

  const clearFile = () => {
    setCertificateFile(null);
    if (fileRef.current) fileRef.current.value = '';
    setErrors((p) => ({ ...p, file: '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = {};
    if (!donationDate) errs.date = 'Choose the date you donated.';
    else if (donationDate > todayStr()) errs.date = 'Donation date cannot be in the future.';
    if (!certificateFile) errs.file = 'Attach your certificate.';
    else if (validFile(certificateFile)) errs.file = validFile(certificateFile);
    setErrors(errs);
    if (Object.keys(errs).length) return;

    const formData = new FormData();
    formData.append('donation_date', donationDate);
    formData.append('certificate', certificateFile);
    formData.append('description', description);
    if (selectedRequestId) formData.append('blood_request_id', selectedRequestId);

    try {
      setSubmitting(true);
      const result = await uploadDonation(formData);
      toast.success(result?.message || 'Certificate uploaded for approval.');
      setDonationDate('');
      setDescription('');
      setSelectedRequestId('');
      clearFile();
      setFormOpen(false);
      fetchDonations();
    } catch (err) {
      setErrors({ form: err.toString() });
    } finally {
      setSubmitting(false);
    }
  };

  const uploadAgain = () => {
    setFormOpen(true);
    setTimeout(() => {
      formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      formRef.current?.querySelector('input,select')?.focus();
    }, 0);
  };

  const selectedReq = requests.find((r) => String(r.id) === String(selectedRequestId));

  const columns = [
    { key: 'donation_date', header: 'Date', render: (d) => <strong>{formatDate(d.donation_date)}</strong> },
    {
      key: 'status', header: 'Status',
      render: (d) => (
        <div className={styles.statusCell}>
          <StatusBadge status={d.status} />
          {d.status === 'rejected' && d.rejection_reason && (
            <span className={styles.reason}>Reason: {d.rejection_reason}</span>
          )}
        </div>
      ),
    },
    { key: 'description', header: 'Note', render: (d) => <span className={styles.note}>{d.description || '—'}</span> },
    {
      key: 'certificate_url', header: 'Certificate',
      render: (d) => d.certificate_url ? (
        <a href={`${BASE_URL}${d.certificate_url}`} target="_blank" rel="noopener noreferrer" className={styles.link}>
          View certificate<span className="sr-only"> for {formatDate(d.donation_date)} (opens in new tab)</span>
        </a>
      ) : '—',
    },
  ];

  return (
    <div className={styles.page}>
      <PageHeader
        title="My donations"
        description="Upload your donation certificates and track their approval."
        actions={
          <Button className={styles.openBtn} onClick={() => setFormOpen((o) => !o)} aria-expanded={formOpen} aria-controls="upload-card">
            <UploadCloud size={18} aria-hidden="true" />{formOpen ? 'Hide upload form' : 'Upload certificate'}
          </Button>
        }
      />

      <div className={styles.grid}>
        <div id="upload-card" ref={formRef} className={`${styles.formWrap} ${formOpen ? styles.formOpen : ''}`}>
        <Card className={styles.formCard}>
          <h2 className={styles.cardTitle}>Upload certificate</h2>
          <form onSubmit={handleSubmit} className={styles.form} noValidate>
            {errors.form && <ErrorState message={errors.form} />}

            <div>
              <Field as="select" label="Linked request (optional)" value={selectedRequestId}
                onChange={(e) => setSelectedRequestId(e.target.value)}>
                <option value="">None / voluntary donation</option>
                {requests.map((req) => (
                  <option key={req.id} value={req.id}>
                    {req.required_blood_group} for {req.patient_name} ({req.hospital_name})
                  </option>
                ))}
              </Field>
              {selectedReq && (
                <span className={styles.chip}>Blood group {selectedReq.required_blood_group}</span>
              )}
            </div>

            <Field type="date" label="Donation date" required max={todayStr()} value={donationDate}
              onChange={(e) => setDonationDate(e.target.value)} error={errors.date} />

            <Field as="textarea" label="Note (optional)" rows={3} value={description}
              placeholder="E.g. Donated at General Hospital via NSS camp"
              onChange={(e) => setDescription(e.target.value)} />

            <div className={styles.fileField}>
              <span className={styles.fileLabel} id="cert-label">Certificate file <span className={styles.req}>(required)</span></span>
              {!certificateFile ? (
                <label
                  className={`${styles.drop} ${dragOver ? styles.dropOver : ''} ${errors.file ? styles.dropErr : ''}`}
                  onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
                  onDragLeave={() => setDragOver(false)}
                  onDrop={(e) => { e.preventDefault(); setDragOver(false); pickFile(e.dataTransfer.files?.[0]); }}
                >
                  <UploadCloud size={28} aria-hidden="true" />
                  <span className={styles.dropMain}>Drag a file here or <u>browse</u></span>
                  <span className={styles.dropHint}>JPG, PNG or PDF, up to {MAX_MB} MB</span>
                  <input ref={fileRef} type="file" accept={ACCEPT} className="sr-only" aria-labelledby="cert-label"
                    aria-invalid={errors.file ? true : undefined} aria-describedby={errors.file ? 'cert-err' : undefined}
                    onChange={(e) => pickFile(e.target.files?.[0])} />
                </label>
              ) : (
                <div className={styles.preview}>
                  <FileCheck size={22} aria-hidden="true" />
                  <span className={styles.fileName}>{certificateFile.name}</span>
                  <button type="button" className={styles.removeFile} onClick={clearFile} aria-label={`Remove ${certificateFile.name}`}>
                    <X size={18} aria-hidden="true" />
                  </button>
                </div>
              )}
              {errors.file && <div id="cert-err" className={styles.fieldErr} role="alert">{errors.file}</div>}
            </div>

            <Button type="submit" block loading={submitting}>{submitting ? 'Uploading…' : 'Upload for approval'}</Button>
          </form>
        </Card>
        </div>

        <section aria-labelledby="hist-h" className={styles.history}>
          <h2 id="hist-h" className={styles.cardTitle}>Donation history</h2>
          {error && <ErrorState message={error} onRetry={fetchDonations} />}
          <DataTable
            columns={columns}
            rows={donations}
            searchable={false}
            loading={isLoading}
            caption="Donation history"
            actions={(d) => d.status === 'rejected' ? (
              <Button size="sm" variant="secondary" onClick={uploadAgain}>Upload again</Button>
            ) : null}
            empty={
              <EmptyState icon={FileText} title="No uploads yet"
                action={<Button onClick={uploadAgain}>Upload certificate</Button>}>
                Upload a donation certificate to start tracking your donations.
              </EmptyState>
            }
          />
        </section>
      </div>
    </div>
  );
};

export default MyDonations;
