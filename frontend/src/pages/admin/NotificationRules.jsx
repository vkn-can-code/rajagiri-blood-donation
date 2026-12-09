import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { BellRing } from 'lucide-react';
import {
  getNotificationRules, updateNotificationRules, DEFAULT_RULES, USE_MOCK,
} from '../../services/notificationRulesService';
import { useToast } from '../../context/ToastContext';
import { useConfirm } from '../../context/ConfirmationContext';
import { PageHeader, Card, Field, Button, ErrorState, Skeleton } from '../../components/ui';
import styles from './NotificationRules.module.css';

const HHMM = /^([01]\d|2[0-3]):[0-5]\d$/;
const TIERS = ['normal', 'high', 'critical'];
const TIER_LABEL = { normal: 'Normal', high: 'High', critical: 'Critical' };

/** Form state is strings so inputs can be edited freely; radius '' = unlimited. */
const toForm = (r) => ({
  cooldown_days: String(r.cooldown_days),
  radius: Object.fromEntries(TIERS.map((t) => [t, r.radius_km[t] === null ? '' : String(r.radius_km[t])])),
  include_donors_without_location: r.include_donors_without_location,
  quiet_start: r.default_quiet_hours.start,
  quiet_end: r.default_quiet_hours.end,
  critical_bypass_quiet_hours: r.critical_bypass_quiet_hours,
  daily_push_cap: String(r.daily_push_cap),
  max_pushes_per_request: String(r.max_pushes_per_request),
  volunteer_cap_multiplier: String(r.volunteer_cap_multiplier),
});

const intIn = (s, min, max) => /^\d+$/.test(s) && +s >= min && +s <= max;
const toRules = (f) => ({
  cooldown_days: +f.cooldown_days,
  radius_km: Object.fromEntries(TIERS.map((t) => [t, f.radius[t] === '' ? null : +f.radius[t]])),
  include_donors_without_location: f.include_donors_without_location,
  default_quiet_hours: { start: f.quiet_start, end: f.quiet_end },
  critical_bypass_quiet_hours: f.critical_bypass_quiet_hours,
  daily_push_cap: +f.daily_push_cap,
  max_pushes_per_request: +f.max_pushes_per_request,
  volunteer_cap_multiplier: +f.volunteer_cap_multiplier,
});

/** Client-side validation to the backend-gap ranges. Returns {fieldKey: message}. */
export const validate = (f) => {
  const e = {};
  if (!intIn(f.cooldown_days, 56, 365)) e.cooldown_days = 'Enter a whole number from 56 to 365.';
  TIERS.forEach((t) => {
    if (f.radius[t] !== '' && !intIn(f.radius[t], 1, 500)) e[`radius_km.${t}`] = 'Leave empty for unlimited, or enter 1 to 500.';
  });
  if (!HHMM.test(f.quiet_start)) e.quiet_start = 'Enter a time as HH:MM.';
  if (!HHMM.test(f.quiet_end)) e.quiet_end = 'Enter a time as HH:MM.';
  if (!e.quiet_start && !e.quiet_end && f.quiet_start === f.quiet_end) e.quiet_end = 'Start and end must differ.';
  if (!intIn(f.daily_push_cap, 1, 20)) e.daily_push_cap = 'Enter a whole number from 1 to 20.';
  if (!intIn(f.max_pushes_per_request, 1, 5)) e.max_pushes_per_request = 'Enter a whole number from 1 to 5.';
  if (!intIn(f.volunteer_cap_multiplier, 1, 10)) e.volunteer_cap_multiplier = 'Enter a whole number from 1 to 10.';
  return e;
};

// Map backend field paths (e.g. "radius_km.high", "default_quiet_hours") onto form fields.
const mapServerErrors = (fe) => {
  const out = {};
  Object.entries(fe || {}).forEach(([k, m]) => {
    out[k === 'default_quiet_hours' ? 'quiet_end' : k] = m;
  });
  return out;
};

const describeRadius = (v) => (v === null ? 'unlimited' : `${v} km`);
const summarize = (before, after) => {
  const lines = [];
  const add = (label, a, b) => { if (JSON.stringify(a) !== JSON.stringify(b)) lines.push(`${label}: ${a} → ${b}`); };
  add('Cooldown', `${before.cooldown_days} days`, `${after.cooldown_days} days`);
  TIERS.forEach((t) => add(`${TIER_LABEL[t]} radius`, describeRadius(before.radius_km[t]), describeRadius(after.radius_km[t])));
  add('Donors without location', before.include_donors_without_location ? 'included' : 'excluded', after.include_donors_without_location ? 'included' : 'excluded');
  add('Quiet hours', `${before.default_quiet_hours.start}–${before.default_quiet_hours.end}`, `${after.default_quiet_hours.start}–${after.default_quiet_hours.end}`);
  add('Critical bypasses quiet hours', before.critical_bypass_quiet_hours ? 'yes' : 'no', after.critical_bypass_quiet_hours ? 'yes' : 'no');
  add('Daily push cap', before.daily_push_cap, after.daily_push_cap);
  add('Pushes per request', before.max_pushes_per_request, after.max_pushes_per_request);
  add('Volunteer cap multiplier', `${before.volunteer_cap_multiplier}×`, `${after.volunteer_cap_multiplier}×`);
  return lines;
};

const Toggle = ({ id, label, hint, checked, onChange, disabled }) => (
  <div className={styles.toggleRow}>
    <div>
      <label htmlFor={id} className={styles.toggleLabel}>{label}</label>
      {hint && <p className={styles.hint}>{hint}</p>}
    </div>
    <input id={id} type="checkbox" role="switch" className={styles.check} checked={checked}
      disabled={disabled} onChange={(e) => onChange(e.target.checked)} />
  </div>
);

const NotificationRules = () => {
  const toast = useToast();
  const confirm = useConfirm();
  const [saved, setSaved] = useState(null); // last rules from server
  const [form, setForm] = useState(null);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(null);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState(null);

  const load = useCallback(async () => {
    setLoading(true); setLoadError(null);
    try {
      const r = await getNotificationRules();
      setSaved(r); setForm(toForm(r)); setErrors({});
    } catch (err) {
      setLoadError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);
  useEffect(() => { load(); }, [load]);

  const dirty = useMemo(() => saved && form && JSON.stringify(form) !== JSON.stringify(toForm(saved)), [saved, form]);
  const set = (patch) => setForm((f) => ({ ...f, ...patch }));
  const setRadius = (t, v) => setForm((f) => ({ ...f, radius: { ...f.radius, [t]: v } }));

  const submit = async (e) => {
    e.preventDefault();
    setSaveError(null);
    const v = validate(form);
    setErrors(v);
    if (Object.keys(v).length) {
      document.querySelector('[aria-invalid="true"]')?.focus();
      return;
    }
    const next = toRules(form);
    const lines = summarize(saved, next);
    if (!lines.length) { toast.info('No changes to save.'); return; }
    const ok = await confirm({
      title: 'Save notification rules?',
      message: (
        <>
          These rules decide which donors are notified about blood requests.
          {lines.map((l) => <React.Fragment key={l}><br />{l}</React.Fragment>)}
        </>
      ),
      confirmText: 'Save rules',
    });
    if (!ok) return;
    setSaving(true);
    try {
      const r = await updateNotificationRules(next);
      setSaved(r); setForm(toForm(r));
      toast.success('Notification rules saved.', 'Saved');
    } catch (err) {
      setErrors(mapServerErrors(err.fieldErrors));
      setSaveError(err.message);
      toast.error(err.message, 'Save failed');
    } finally {
      setSaving(false);
    }
  };

  const resetDefaults = async () => {
    const ok = await confirm({
      title: 'Reset to defaults?',
      message: 'This fills the form with the default rules. Nothing changes until you save.',
      confirmText: 'Reset form',
    });
    if (!ok) return;
    setForm(toForm(DEFAULT_RULES)); setErrors({}); setSaveError(null);
  };

  return (
    <div className={styles.page}>
      <PageHeader title="Notification rules"
        description="Control which donors are notified when a blood request is created." />
      {USE_MOCK && <div className={styles.mockBanner} role="note">Mock data: changes are not saved to the server.</div>}

      {loading && <Card><div className={styles.skels}>{[0, 1, 2, 3].map((i) => <Skeleton key={i} height={44} />)}</div></Card>}
      {loadError && <ErrorState message={loadError} onRetry={load} />}

      {form && (
        <form onSubmit={submit} noValidate aria-busy={saving || undefined}>
          {saveError && <ErrorState message={saveError} />}
          <fieldset className={styles.group} disabled={saving}>
            <Card>
              <legend className={styles.legend}><BellRing size={18} aria-hidden="true" /> Eligibility</legend>
              <Field label="Cooldown between donations (days)" type="number" inputMode="numeric" min={56} max={365}
                hint="Donors are not notified until this many days after their last donation. 56 to 365."
                value={form.cooldown_days} error={errors.cooldown_days}
                onChange={(e) => set({ cooldown_days: e.target.value })} />
              <Field label="Volunteer cap multiplier" type="number" inputMode="numeric" min={1} max={10}
                hint="Responses accepted = units needed × this number. 1 to 10."
                value={form.volunteer_cap_multiplier} error={errors.volunteer_cap_multiplier}
                onChange={(e) => set({ volunteer_cap_multiplier: e.target.value })} />
            </Card>

            <Card>
              <legend className={styles.legend}>Radius by urgency (km)</legend>
              <p className={styles.hint}>Leave empty for unlimited.</p>
              <div className={styles.grid3}>
                {TIERS.map((t) => (
                  <Field key={t} label={`${TIER_LABEL[t]} urgency`} type="number" inputMode="numeric" min={1} max={500}
                    placeholder="Unlimited" value={form.radius[t]} error={errors[`radius_km.${t}`]}
                    onChange={(e) => setRadius(t, e.target.value)} />
                ))}
              </div>
              <Toggle id="nr-noloc" label="Include donors without a location"
                hint="When off, donors who have not shared a location are skipped."
                checked={form.include_donors_without_location} disabled={saving}
                onChange={(v) => set({ include_donors_without_location: v })} />
            </Card>

            <Card>
              <legend className={styles.legend}>Push limits and quiet hours</legend>
              <div className={styles.grid2}>
                <Field label="Daily push cap per donor" type="number" inputMode="numeric" min={1} max={20}
                  hint="1 to 20." value={form.daily_push_cap} error={errors.daily_push_cap}
                  onChange={(e) => set({ daily_push_cap: e.target.value })} />
                <Field label="Pushes per request" type="number" inputMode="numeric" min={1} max={5}
                  hint="1 to 5." value={form.max_pushes_per_request} error={errors.max_pushes_per_request}
                  onChange={(e) => set({ max_pushes_per_request: e.target.value })} />
                <Field label="Quiet hours start" type="time" value={form.quiet_start} error={errors.quiet_start}
                  onChange={(e) => set({ quiet_start: e.target.value })} />
                <Field label="Quiet hours end" type="time" value={form.quiet_end} error={errors.quiet_end}
                  onChange={(e) => set({ quiet_end: e.target.value })} />
              </div>
              <Toggle id="nr-bypass" label="Critical requests bypass quiet hours"
                hint="Critical-urgency pushes are sent even during quiet hours."
                checked={form.critical_bypass_quiet_hours} disabled={saving}
                onChange={(v) => set({ critical_bypass_quiet_hours: v })} />
            </Card>
          </fieldset>

          <div className={styles.actions}>
            <Button variant="ghost" onClick={resetDefaults} disabled={saving}>Reset to defaults</Button>
            <Button variant="secondary" onClick={() => { setForm(toForm(saved)); setErrors({}); setSaveError(null); }}
              disabled={!dirty || saving}>Discard changes</Button>
            <Button type="submit" loading={saving} disabled={!dirty}>Save rules</Button>
          </div>
        </form>
      )}
    </div>
  );
};

export default NotificationRules;
