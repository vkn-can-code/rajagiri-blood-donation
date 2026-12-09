import React, { useId, useState } from 'react';
import { Eye, EyeOff, AlertCircle, Check, Circle } from 'lucide-react';
import styles from './Field.module.css';

/**
 * Label + input + hint + error. Visible label always; error linked via
 * aria-describedby. Use `type="password"` for a show/hide toggle and
 * `rules=[{label, ok}]` for a live rule checklist. `as="textarea"` / `as="select"` supported.
 */
const Field = React.forwardRef(function Field(
  { label, hint, error, required, type = 'text', as: Tag = 'input', rules, className = '',
    children, id: idProp, ...rest },
  ref
) {
  const auto = useId();
  const id = idProp || auto;
  const [show, setShow] = useState(false);
  const isPw = type === 'password';
  const describedBy = [hint && `${id}-hint`, error && `${id}-err`, rules && `${id}-rules`].filter(Boolean).join(' ') || undefined;
  const inputType = Tag === 'input' ? (isPw && show ? 'text' : type) : undefined;
  const cls = Tag === 'select' ? 'select' : `${styles.input} ${isPw ? styles.hasToggle : ''}`;
  return (
    <div className={`${styles.field} ${error ? styles.invalid : ''} ${className}`}>
      <label htmlFor={id} className={styles.label}>
        {label}{required && <span className={styles.req}>(required)</span>}
      </label>
      <div className={styles.wrap}>
        <Tag
          ref={ref}
          id={id}
          type={inputType}
          className={cls}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          aria-required={required || undefined}
          {...rest}
        >
          {children}
        </Tag>
        {isPw && (
          <button type="button" className={styles.toggle} aria-pressed={show}
            aria-label={show ? 'Hide password' : 'Show password'} onClick={() => setShow(s => !s)}>
            {show ? <EyeOff size={20} aria-hidden="true" /> : <Eye size={20} aria-hidden="true" />}
          </button>
        )}
      </div>
      {hint && <div id={`${id}-hint`} className={styles.hint}>{hint}</div>}
      {rules && (
        <ul id={`${id}-rules`} className={styles.rules}>
          {rules.map(r => (
            <li key={r.label} className={r.ok ? styles.ok : ''}>
              {r.ok ? <Check size={14} aria-hidden="true" /> : <Circle size={14} aria-hidden="true" />}
              {r.label}<span className="sr-only">{r.ok ? ' (met)' : ' (not met)'}</span>
            </li>
          ))}
        </ul>
      )}
      {error && (
        <div id={`${id}-err`} className={styles.error}>
          <AlertCircle size={14} aria-hidden="true" />{error}
        </div>
      )}
    </div>
  );
});

export default Field;
