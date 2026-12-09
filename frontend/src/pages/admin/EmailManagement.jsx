import React, { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../../hooks/useAuth';
import { useToast } from '../../context/ToastContext';
import { useConfirm } from '../../context/ConfirmationContext';
import styles from './EmailManagement.module.css';
import { Send, Clock, PenSquare, XCircle, Mail } from 'lucide-react';
import axios from 'axios';
import { PageHeader, Card, Tabs, DataTable, EmptyState, ErrorState, Button, Field, StatusBadge } from '../../components/ui';

const EMAIL_TEMPLATES = [
  {
    id: 'custom',
    name: 'Custom / Plain Text',
    subject: '',
    defaultMessage: 'Type your message here...',
    generateHtml: (text) => text.replace(/\n/g, '<br>')
  },
  {
    id: 'announcement',
    name: 'General Announcement',
    subject: 'Important Update from RLYFE Dashboard',
    defaultMessage: 'We are writing to inform you about an important update regarding your RLYFE Blood Donation account.\n\n[Insert details here...]',
    generateHtml: (text) => `<div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #eaeaea; border-radius: 8px;">
  <h2 style="color: #d93025; text-align: center;">RLYFE Announcement</h2>
  <p>Hello,</p>
  <div style="font-size: 16px; line-height: 1.5; color: #333;">
    ${text.replace(/\n/g, '<br>')}
  </div>
  <br>
  <p>Thank you for your continued support!</p>
  <p><strong>- The RLYFE Team</strong></p>
</div>`
  },
  {
    id: 'urgent_request',
    name: 'Urgent Alert',
    subject: 'URGENT: Blood Donation Needed',
    defaultMessage: 'Blood Group Required: [O+]\nLocation: [Hospital Name]\nContact: [Phone Number]\n\nAn urgent request matching your profile has been created in your area. If you are eligible and able to donate, please check the app immediately or contact the number provided.',
    generateHtml: (text) => `<div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #fff3f3; border: 2px solid #d93025; border-radius: 8px;">
  <h2 style="color: #d93025; text-align: center; text-transform: uppercase;">Urgent Blood Request</h2>
  <div style="font-size: 16px; line-height: 1.5; color: #333; margin: 20px 0;">
    ${text.replace(/\n/g, '<br>')}
  </div>
  <div style="text-align: center; margin-top: 25px;">
    <a href="#" style="background-color: #d93025; color: white; padding: 12px 25px; text-decoration: none; border-radius: 4px; font-weight: bold;">View Request Details</a>
  </div>
</div>`
  },
  {
    id: 'newsletter',
    name: 'Monthly Newsletter',
    subject: 'RLYFE Monthly Newsletter',
    defaultMessage: 'Welcome to this month\'s newsletter!\n\nHere are some highlights from the past month:\n- Milestone 1\n- Milestone 2\n\nStay tuned for more updates next month.',
    generateHtml: (text) => `<div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 0; background-color: #ffffff; border-radius: 8px; overflow: hidden; box-shadow: 0 4px 6px rgba(0,0,0,0.1);">
  <div style="background-color: #d93025; padding: 20px; text-align: center; color: white;">
    <h1 style="margin: 0;">RLYFE Impact Report</h1>
  </div>
  <div style="padding: 30px; font-size: 16px; line-height: 1.6; color: #444;">
    ${text.replace(/\n/g, '<br>')}
  </div>
  <div style="background-color: #f8f9fa; padding: 15px; text-align: center; font-size: 12px; color: #888;">
    <p>&copy; ${new Date().getFullYear()} RLYFE. All rights reserved.</p>
  </div>
</div>`
  },
  {
    id: 'camp_invite',
    name: 'Blood Camp Invitation',
    subject: 'You\'re Invited: Upcoming Blood Donation Camp!',
    defaultMessage: 'We are organizing a blood donation camp in your area!\n\nDate: [Date]\nTime: [Time]\nVenue: [Location]\n\nYour single donation can save up to 3 lives. We hope to see you there!',
    generateHtml: (text) => `<div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; max-width: 600px; margin: 0 auto; padding: 25px; border-top: 5px solid #d93025; background-color: #fafafa; border-radius: 0 0 8px 8px;">
  <h2 style="color: #333;">Blood Donation Camp Details</h2>
  <div style="font-size: 15px; line-height: 1.6; background: white; padding: 20px; border-radius: 6px; box-shadow: 0 1px 3px rgba(0,0,0,0.05); margin-top: 20px;">
    ${text.replace(/\n/g, '<br>')}
  </div>
  <p style="text-align: center; margin-top: 30px;">
    <a href="#" style="background-color: #333; color: white; padding: 10px 20px; text-decoration: none; border-radius: 4px;">Register Now</a>
  </p>
</div>`
  }
];

const formatDateTime = (dateString) => {
  if (!dateString) return 'N/A';
  return new Date(dateString).toLocaleString(undefined, {
    year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit',
  });
};

const authHeaders = () => ({ Authorization: `Bearer ${localStorage.getItem('token')}` });

const EmailManagement = () => {
  const { user } = useAuth();
  const toast = useToast();
  const confirm = useConfirm();

  const [activeTab, setActiveTab] = useState('sent');
  const [emails, setEmails] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [selectedTemplate, setSelectedTemplate] = useState('custom');
  const [sending, setSending] = useState(false);
  const [formError, setFormError] = useState('');

  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [recipientCategory, setRecipientCategory] = useState('custom');
  const [formData, setFormData] = useState({ to: '', subject: '', message: '', scheduled_at: '' });

  const fetchEmails = useCallback(async (status) => {
    setLoading(true);
    setError(null);
    try {
      const res = await axios.get('/api/admin/emails', {
        params: { status, page, limit: 10 },
        headers: authHeaders(),
      });
      setEmails(res.data.data);
      setTotalPages(res.data.totalPages);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch emails.');
    } finally {
      setLoading(false);
    }
  }, [page]);

  useEffect(() => {
    if (activeTab === 'sent' || activeTab === 'scheduled') {
      fetchEmails(activeTab === 'sent' ? 'history' : 'scheduled');
    }
  }, [activeTab, fetchEmails]);

  const handleTemplateChange = (e) => {
    const templateId = e.target.value;
    setSelectedTemplate(templateId);
    const template = EMAIL_TEMPLATES.find(t => t.id === templateId);
    if (template) setFormData(prev => ({ ...prev, subject: template.subject, message: template.defaultMessage }));
  };

  const getRenderedHtml = () => {
    const template = EMAIL_TEMPLATES.find(t => t.id === selectedTemplate);
    if (!template) return formData.message;
    return template.generateHtml(formData.message || ' ');
  };

  const handleComposeSubmit = async (e) => {
    e.preventDefault();
    const finalRecipient = recipientCategory === 'custom' ? formData.to : `CATEGORY:${recipientCategory}`;
    if (!finalRecipient || !formData.subject || (!formData.message && !getRenderedHtml())) {
      setFormError('Please fill out all required fields.');
      return;
    }
    setFormError('');
    setSending(true);
    try {
      const payload = {
        to: finalRecipient,
        subject: formData.subject,
        html: getRenderedHtml(),
        scheduled_at: formData.scheduled_at,
      };
      await axios.post('/api/admin/emails/schedule', payload, { headers: authHeaders() });
      toast.success(formData.scheduled_at ? 'Email scheduled.' : 'Email sent.');
      setFormData({ to: '', subject: '', message: '', scheduled_at: '' });
      setSelectedTemplate('custom');
      setRecipientCategory('custom');
      setActiveTab(formData.scheduled_at ? 'scheduled' : 'sent');
      setPage(1);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to dispatch email.');
      setActiveTab('sent');
      setPage(1);
    } finally {
      setSending(false);
    }
  };

  const handleCancelEmail = async (email) => {
    const ok = await confirm({
      title: 'Cancel scheduled email?',
      message: `The email "${email.subject}" to ${email.recipient_email} will not be sent. This cannot be undone.`,
      confirmText: 'Cancel email',
      cancelText: 'Keep scheduled',
      type: 'danger',
    });
    if (!ok) return;
    try {
      await axios.delete(`/api/admin/emails/${email.id}`, { headers: authHeaders() });
      toast.success('Scheduled email cancelled.');
      fetchEmails('scheduled');
    } catch (err) {
      toast.error('Failed to cancel email.');
    }
  };

  if (!user || (user.role !== 'super_admin' && user.role !== 'admin')) {
    return <div className={styles.container}><ErrorState message="Unauthorized access." /></div>;
  }

  const tabs = [
    { value: 'sent', label: 'History log' },
    { value: 'scheduled', label: 'Scheduled' },
    { value: 'compose', label: 'Compose' },
  ];

  const columns = [
    { key: 'subject', header: 'Subject' },
    { key: 'recipient_email', header: 'To', render: e => <span className={styles.wrap}>{e.recipient_email}</span> },
    activeTab === 'sent'
      ? { key: 'date', header: 'Date', render: e => formatDateTime(e.sent_at || e.createdAt) }
      : { key: 'scheduled_at', header: 'Scheduled for', render: e => formatDateTime(e.scheduled_at) },
    { key: 'status', header: 'Status', render: e => (
      <div>
        <StatusBadge status={e.status === 'sent' ? 'approved' : e.status === 'scheduled' ? 'pending' : 'rejected'} label={e.status} />
        {e.error_message && <div className={styles.errText}>{e.error_message}</div>}
      </div>
    ) },
  ];

  const rows = emails.map(e => ({ ...e, date: e.sent_at || e.createdAt }));

  return (
    <div className={styles.container}>
      <PageHeader
        title="Email management"
        description="Monitor system emails, review scheduled sends and dispatch custom messages."
        actions={activeTab !== 'compose' && <Button onClick={() => setActiveTab('compose')}><PenSquare size={18} aria-hidden="true" />Compose email</Button>}
      />
      <Tabs label="Email views" tabs={tabs} value={activeTab} onChange={(v) => { setActiveTab(v); setPage(1); }} />

      {activeTab !== 'compose' && (
        <>
          {error && <ErrorState message={error} onRetry={() => fetchEmails(activeTab === 'sent' ? 'history' : 'scheduled')} />}
          <DataTable
            caption={activeTab === 'sent' ? 'Sent email history' : 'Scheduled emails'}
            columns={columns}
            rows={rows}
            loading={loading}
            searchable={false}
            pageSize={100}
            actions={activeTab === 'scheduled' ? (e => (
              <Button size="sm" variant="danger" aria-label={`Cancel scheduled email ${e.subject}`} onClick={() => handleCancelEmail(e)}>
                <XCircle size={16} aria-hidden="true" />Cancel
              </Button>
            )) : undefined}
            empty={<EmptyState icon={activeTab === 'sent' ? Mail : Clock} title={activeTab === 'sent' ? 'No emails sent yet' : 'Nothing scheduled'}>{activeTab === 'sent' ? 'Sent and failed emails appear here.' : 'Emails you schedule will wait here until they send.'}</EmptyState>}
          />
          {totalPages > 1 && (
            <div className={styles.pagination}>
              <Button size="sm" variant="secondary" disabled={page === 1} onClick={() => setPage(p => p - 1)}>Previous</Button>
              <span>Page {page} of {totalPages}</span>
              <Button size="sm" variant="secondary" disabled={page === totalPages} onClick={() => setPage(p => p + 1)}>Next</Button>
            </div>
          )}
        </>
      )}

      {activeTab === 'compose' && (
        <div className={styles.composeContainer}>
          <form onSubmit={handleComposeSubmit} className={styles.composeForm}>
            <Card as="section" aria-labelledby="em-recipients">
              <h2 id="em-recipients" className={styles.sectionTitle}>Recipients and template</h2>
              <Field as="select" label="Template" value={selectedTemplate} onChange={handleTemplateChange}>
                {EMAIL_TEMPLATES.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
              </Field>
              <Field as="select" label="Recipient category" required value={recipientCategory} onChange={e => setRecipientCategory(e.target.value)}>
                <option value="custom">Specific email address</option>
                <option value="all">All activated users</option>
                <option value="student">Students</option>
                <option value="faculty">Faculty</option>
                <option value="volunteer">Volunteers</option>
                <option value="admin">Administrators</option>
              </Field>
              {recipientCategory === 'custom' && (
                <Field label="Recipient email" type="email" required placeholder="user@example.com" value={formData.to} onChange={e => setFormData({ ...formData, to: e.target.value })} />
              )}
              {recipientCategory !== 'custom' && (
                <p className={styles.warn}>This will email every user in the selected group.</p>
              )}
            </Card>
            <Card as="section" aria-labelledby="em-content">
              <h2 id="em-content" className={styles.sectionTitle}>Message</h2>
              <Field label="Subject" required placeholder="Email subject" value={formData.subject} onChange={e => setFormData({ ...formData, subject: e.target.value })} />
              <Field as="textarea" label="Message content" required rows={12} placeholder="Type your message here..." value={formData.message} onChange={e => setFormData({ ...formData, message: e.target.value })} />
              <Field label="Schedule at (optional)" type="datetime-local" hint="Leave blank to send immediately." value={formData.scheduled_at} onChange={e => setFormData({ ...formData, scheduled_at: e.target.value })} />
              {formError && <ErrorState message={formError} />}
              <div className={styles.submitRow}>
                <Button type="submit" loading={sending}><Send size={18} aria-hidden="true" />{formData.scheduled_at ? 'Schedule email' : 'Send email'}</Button>
              </div>
            </Card>
          </form>

          <Card as="section" aria-labelledby="em-preview" className={styles.composePreview}>
            <h2 id="em-preview" className={styles.sectionTitle}>Live preview</h2>
            <iframe
              className={styles.previewFrame}
              title="Email HTML preview"
              srcDoc={getRenderedHtml() || '<div style="color: #999; text-align: center; padding-top: 50px; font-family: sans-serif;">Live preview will appear here...</div>'}
              sandbox="allow-same-origin"
            />
          </Card>
        </div>
      )}
    </div>
  );
};

export default EmailManagement;
