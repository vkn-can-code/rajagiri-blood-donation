import React from 'react';
import styles from './Button.module.css';

/**
 * Shared button. Variants: primary | secondary | danger | ghost | link.
 * Sizes: md (44px) | sm (36px, 44px on mobile). `loading` keeps the label,
 * shows a spinner and sets aria-busy. Pass `as={Link}` + `to` to render a link.
 */
const Button = React.forwardRef(function Button(
  { children, variant = 'primary', size = 'md', block = false, loading = false,
    disabled = false, className = '', type = 'button', as: Tag = 'button', ...rest },
  ref
) {
  const cls = [styles.btn, styles[variant] || styles.primary, size === 'sm' ? styles.sm : '',
    block ? styles.block : '', className].filter(Boolean).join(' ');
  const isDisabled = disabled || loading;
  const extra = Tag === 'button'
    ? { type, disabled: isDisabled }
    : { 'aria-disabled': isDisabled || undefined };
  return (
    <Tag ref={ref} className={cls} aria-busy={loading || undefined} {...extra} {...rest}>
      {loading && <span className={styles.spin} aria-hidden="true" />}
      {children}
    </Tag>
  );
});

export default Button;
