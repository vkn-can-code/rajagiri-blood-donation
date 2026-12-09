import React, { useEffect, useId, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { CheckCircle2, Clock, XCircle, CircleDot, X, AlertCircle, Search, Inbox } from 'lucide-react';
import styles from './ui.module.css';
import Button from './Button';
import Field from './Field';
import Spinner from '../../pages/common/Spinner';

export { Button, Field, Spinner };
export { roleLabel, initials, formatDate, relativeDate } from '../../utils/roleLabel';

export const Card = ({ children, className = '', as: Tag = 'div', ...rest }) => (
  <Tag className={`${styles.card} ${className}`} {...rest}>{children}</Tag>
);

export const StatCard = ({ value, label, icon: Icon, to }) => {
  const body = (
    <Card className={styles.stat}>
      {Icon && <span className={styles.statIcon}><Icon size={22} aria-hidden="true" /></span>}
      <div><div className={styles.statValue}>{value}</div><div className={styles.statLabel}>{label}</div></div>
    </Card>
  );
  return body;
};

const BADGES = {
  pending: ['warning', Clock, 'Pending'],
  approved: ['success', CheckCircle2, 'Approved'],
  rejected: ['danger', XCircle, 'Rejected'],
  active: ['success', CircleDot, 'Active'],
  closed: ['neutral', CircleDot, 'Closed'],
  fulfilled: ['info', CheckCircle2, 'Fulfilled'],
};
export const StatusBadge = ({ status, label }) => {
  const key = String(status || '').toLowerCase();
  const [tone, Icon, text] = BADGES[key] || ['neutral', CircleDot, label || (key ? key[0].toUpperCase() + key.slice(1).replace(/_/g, ' ') : '—')];
  return <span className={`${styles.badge} ${styles['tone-' + tone]}`}><Icon size={12} aria-hidden="true" />{label || text}</span>;
};

export const EmptyState = ({ icon: Icon = Inbox, title, children, action }) => (
  <div className={styles.empty}>
    <Icon size={48} className={styles.emptyIcon} aria-hidden="true" />
    <h3 className={styles.emptyTitle}>{title}</h3>
    {children && <p className={styles.emptyText}>{children}</p>}
    {action}
  </div>
);

export const ErrorState = ({ message = 'Something went wrong.', onRetry }) => (
  <div className={styles.alert} role="alert">
    <AlertCircle size={18} aria-hidden="true" />
    <div className={styles.alertBody}>{message}</div>
    {onRetry && <Button size="sm" variant="secondary" onClick={onRetry}>Try again</Button>}
  </div>
);

export const Skeleton = ({ width = '100%', height = 16, style }) => (
  <span className={styles.skel} style={{ width, height, ...style }} aria-hidden="true" />
);

export const PageHeader = ({ title, description, actions }) => (
  <div className={styles.pageHeader}>
    <div><h1>{title}</h1>{description && <p className={styles.pageDesc}>{description}</p>}</div>
    {actions && <div className={styles.pageActions}>{actions}</div>}
  </div>
);

export const Tabs = ({ tabs, value, onChange, label }) => {
  const onKey = (e) => {
    const i = tabs.findIndex(t => t.value === value);
    let n = null;
    if (e.key === 'ArrowRight') n = (i + 1) % tabs.length;
    if (e.key === 'ArrowLeft') n = (i - 1 + tabs.length) % tabs.length;
    if (n !== null) { e.preventDefault(); onChange(tabs[n].value); e.currentTarget.parentElement.children[n]?.focus(); }
  };
  return (
    <div role="tablist" aria-label={label} className={styles.tablist}>
      {tabs.map(t => (
        <button key={t.value} role="tab" type="button" className={styles.tab}
          aria-selected={t.value === value} tabIndex={t.value === value ? 0 : -1}
          onClick={() => onChange(t.value)} onKeyDown={onKey}>
          {t.label}{t.count != null && <span className={styles.count}>{t.count}</span>}
        </button>
      ))}
    </div>
  );
};

const FOCUSABLE = 'a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])';

/** Accessible dialog: role=dialog, focus trap, Esc/backdrop close, focus return, bottom sheet on mobile. */
export const Modal = ({ title, onClose, children, footer, closeOnBackdrop = true }) => {
  const id = useId();
  const ref = useRef(null);
  useEffect(() => {
    const prev = document.activeElement;
    const node = ref.current;
    (node.querySelector('[data-autofocus]') || node.querySelector(FOCUSABLE))?.focus();
    const onKey = (e) => {
      if (e.key === 'Escape') { e.stopPropagation(); onClose(); return; }
      if (e.key !== 'Tab') return;
      const els = [...node.querySelectorAll(FOCUSABLE)];
      if (!els.length) return;
      const first = els[0], last = els[els.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    document.addEventListener('keydown', onKey);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = overflow; prev?.focus?.(); };
  }, [onClose]);
  return createPortal(
    <div className={styles.overlay} onMouseDown={(e) => { if (closeOnBackdrop && e.target === e.currentTarget) onClose(); }}>
      <div className={styles.modal} role="dialog" aria-modal="true" aria-labelledby={id} ref={ref}>
        <div className={styles.modalHead}>
          <h2 id={id}>{title}</h2>
          <button type="button" className={styles.modalClose} aria-label="Close dialog" onClick={onClose}><X size={20} aria-hidden="true" /></button>
        </div>
        <div className={styles.modalBody}>{children}</div>
        {footer && <div className={styles.modalFoot}>{footer}</div>}
      </div>
    </div>,
    document.body
  );
};

/**
 * DataTable: sticky header, search toolbar, count, pagination; cards under 768px.
 * columns: [{ key, header, render?(row), primary? }]; rowKey; actions?(row) -> node
 */
export const DataTable = ({ columns, rows, rowKey = 'id', actions, searchable = true, searchKeys, pageSize = 20, empty, toolbar, loading, caption }) => {
  const [q, setQ] = useState('');
  const [page, setPage] = useState(0);
  const keys = searchKeys || columns.map(c => c.key);
  const filtered = !q ? rows : rows.filter(r => keys.some(k => String(r[k] ?? '').toLowerCase().includes(q.toLowerCase())));
  useEffect(() => { setPage(0); }, [q, rows]);
  const pages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const start = page * pageSize;
  const view = filtered.slice(start, start + pageSize);
  const cell = (c, r) => (c.render ? c.render(r) : r[c.key] ?? '—');
  return (
    <div className={styles.tableWrap}>
      <div className={styles.toolbar}>
        {searchable && (
          <div className={styles.search}>
            <Search size={18} aria-hidden="true" />
            <input type="search" aria-label="Search" placeholder="Search" value={q} onChange={e => setQ(e.target.value)} />
          </div>
        )}
        {toolbar}
        <span className={styles.countText} aria-live="polite">
          {filtered.length ? `Showing ${start + 1}–${Math.min(start + pageSize, filtered.length)} of ${filtered.length}` : '0 results'}
        </span>
      </div>
      {loading ? (
        <div style={{ padding: 'var(--sp-4)', display: 'grid', gap: 'var(--sp-3)' }}>{[0, 1, 2, 3].map(i => <Skeleton key={i} height={24} />)}</div>
      ) : !view.length ? (empty || <EmptyState title="Nothing to show">No results match your search.</EmptyState>) : (
        <>
          <div className={styles.scroll}>
            <table className={styles.table}>
              {caption && <caption className="sr-only">{caption}</caption>}
              <thead><tr>{columns.map(c => <th key={c.key} scope="col">{c.header}</th>)}{actions && <th scope="col">Actions</th>}</tr></thead>
              <tbody>{view.map(r => (
                <tr key={r[rowKey]}>{columns.map(c => <td key={c.key}>{cell(c, r)}</td>)}{actions && <td>{actions(r)}</td>}</tr>
              ))}</tbody>
            </table>
          </div>
          <ul className={styles.cards}>
            {view.map(r => (
              <li key={r[rowKey]} className={styles.cardItem}>
                <dl style={{ margin: 0, display: 'grid', gap: 'var(--sp-2)' }}>
                  {columns.map(c => <div key={c.key} className={styles.cardRow}><dt>{c.header}</dt><dd>{cell(c, r)}</dd></div>)}
                </dl>
                {actions && <div>{actions(r)}</div>}
              </li>
            ))}
          </ul>
        </>
      )}
      {pages > 1 && (
        <div className={styles.pager}>
          <Button size="sm" variant="secondary" disabled={page === 0} onClick={() => setPage(p => p - 1)}>Previous</Button>
          <span className={styles.countText}>Page {page + 1} of {pages}</span>
          <Button size="sm" variant="secondary" disabled={page >= pages - 1} onClick={() => setPage(p => p + 1)}>Next</Button>
        </div>
      )}
    </div>
  );
};
