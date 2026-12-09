import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { Phone, Award, CheckCircle, FileText } from 'lucide-react';
import { getAllRequestsAdmin, grantCertificate } from '../../services/adminService';
import { Button, Card, DataTable, EmptyState, ErrorState, Modal, PageHeader, StatusBadge, formatDate } from '../../components/ui';
import { useToast } from '../../context/ToastContext';
import { useConfirm } from '../../context/ConfirmationContext';
import styles from './RequestList.module.css';

const RequestList = () => {
    const toast = useToast();
    const confirm = useConfirm();
    const [requests, setRequests] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [openId, setOpenId] = useState(null); // request whose volunteers are shown

    const fetchRequests = useCallback(async () => {
        try {
            setLoading(true);
            setError(null);
            setRequests(await getAllRequestsAdmin());
        } catch (err) {
            console.error('Failed to fetch requests', err);
            setError('Failed to load requests.');
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => { fetchRequests(); }, [fetchRequests]);

    const handleGrantCertificate = async (responseId, studentName) => {
        const ok = await confirm({
            title: 'Grant certificate?',
            message: `Mark ${studentName || 'this volunteer'} as completed and grant the certificate?`,
            confirmText: 'Yes, grant',
            type: 'info',
        });
        if (!ok) return;
        try {
            await grantCertificate(responseId);
            toast.success('Certificate granted successfully!');
            fetchRequests();
        } catch (err) {
            toast.error(err.message || 'Failed to grant certificate.');
        }
    };

    const rows = useMemo(() => requests.map(r => ({
        ...r,
        posted: formatDate(r.createdAt),
        volunteers: r.RequestResponses?.length || 0,
    })), [requests]);

    const open = requests.find(r => r.id === openId);
    const closeModal = useCallback(() => setOpenId(null), []);

    const columns = [
        { key: 'patient_name', header: 'Patient' },
        { key: 'posted', header: 'Posted' },
        { key: 'hospital_name', header: 'Hospital' },
        { key: 'required_blood_group', header: 'Group', render: r => <span className={styles.bloodGroup}>{r.required_blood_group}</span> },
        { key: 'units_required', header: 'Units' },
        { key: 'status', header: 'Status', render: r => <StatusBadge status={r.status === 'open' ? 'active' : r.status} /> },
        { key: 'volunteers', header: 'Volunteers', render: r => (r.volunteers ? `${r.volunteers} volunteer${r.volunteers > 1 ? 's' : ''}` : 'None') },
    ];

    return (
        <div className={styles.page}>
            <PageHeader title="Blood requests and volunteers" description="Review volunteers and verify donation certificates." />
            {error && <ErrorState message={error} onRetry={fetchRequests} />}
            <DataTable columns={columns} rows={rows} loading={loading} caption="Blood requests"
                searchKeys={['patient_name', 'hospital_name', 'required_blood_group', 'status']}
                empty={<EmptyState title="No requests found">Blood requests will appear here.</EmptyState>}
                actions={(r) => (
                    <Button size="sm" variant="secondary" onClick={() => setOpenId(r.id)}>
                        View volunteers
                    </Button>
                )} />

            {open && (
                <Modal title={`Volunteers for ${open.patient_name}`} onClose={closeModal}
                    footer={<Button variant="secondary" onClick={closeModal}>Close</Button>}>
                    {open.RequestResponses?.length ? (
                        <ul className={styles.list}>
                            {open.RequestResponses.map(res => (
                                <li key={res.id}>
                                    <Card className={styles.vol}>
                                        <div className={styles.volHead}>
                                            <strong>{res.User?.name || 'Unknown'}</strong>
                                            <StatusBadge status={res.status === 'accepted' ? 'approved' : res.status} label={res.status ? undefined : 'Unknown'} />
                                        </div>
                                        <p className={styles.muted}>
                                            {res.User?.StudentBatch?.batch_name || '—'} · {res.User?.StudentBatch?.Department?.name || '—'}
                                        </p>
                                        {res.User?.phone_number && (
                                            <a className={styles.tel} href={`tel:${res.User.phone_number}`}>
                                                <Phone size={16} aria-hidden="true" />{res.User.phone_number}
                                            </a>
                                        )}
                                        {res.User?.email && <p className={styles.muted}>{res.User.email}</p>}
                                        <p className={styles.msg}>&ldquo;{res.message || 'No message'}&rdquo;</p>
                                        {res.reason && <p className={styles.muted}>{res.reason}</p>}

                                        {res.certificate_status === 'granted' && (
                                            <span className={styles.donated}><Award size={16} aria-hidden="true" />Blood donated</span>
                                        )}
                                        {res.certificate_url && res.certificate_status !== 'granted' && (
                                            <div className={styles.certRow}>
                                                <a className={styles.certLink} href={res.certificate_url} target="_blank" rel="noreferrer">
                                                    <FileText size={16} aria-hidden="true" />View certificate
                                                </a>
                                                <Button size="sm" onClick={() => handleGrantCertificate(res.id, res.User?.name)}>
                                                    <CheckCircle size={16} aria-hidden="true" />Verify and grant
                                                </Button>
                                            </div>
                                        )}
                                        {!res.certificate_url && res.certificate_status !== 'granted' && (
                                            <span className={styles.muted}>Waiting for certificate</span>
                                        )}
                                    </Card>
                                </li>
                            ))}
                        </ul>
                    ) : (
                        <EmptyState title="No volunteers yet">Nobody has responded to this request.</EmptyState>
                    )}
                </Modal>
            )}
        </div>
    );
};

export default RequestList;
