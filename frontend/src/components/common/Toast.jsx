import React, { useEffect, useState } from 'react';
import { X, CheckCircle, AlertCircle, AlertTriangle, Info } from 'lucide-react';
import styles from './Toast.module.css';

const icons = {
    success: <CheckCircle size={20} color="var(--success-700)" />,
    error: <AlertCircle size={20} color="var(--danger-700)" />,
    warning: <AlertTriangle size={20} color="var(--warning-700)" />,
    info: <Info size={20} color="var(--info-700)" />
};

const Toast = ({ id, type, title, message, duration, onClose }) => {
    // Success/info auto-dismiss after 5s; errors persist until closed (spec §3).
    const autoMs = duration ?? (type === 'error' ? null : 5000);
    const [isExiting, setIsExiting] = useState(false);

    useEffect(() => {
        if (autoMs == null) return undefined;
        const timer = setTimeout(() => {
            handleClose();
        }, autoMs);

        return () => clearTimeout(timer);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [autoMs]);

    const handleClose = () => {
        setIsExiting(true);
        setTimeout(() => {
            onClose(id);
        }, 300); // Wait for animation
    };

    return (
        <div role={type === 'error' ? 'alert' : 'status'} className={`${styles.toast} ${styles[type]} ${isExiting ? styles.exiting : ''}`}>
            <div className={styles.icon}>
                {icons[type]}
            </div>
            <div className={styles.content}>
                {title && <div className={styles.title}>{title}</div>}
                <div className={styles.message}>{message}</div>
            </div>
            <button type="button" aria-label="Dismiss notification" onClick={handleClose} className={styles.closeBtn}>
                <X size={18} />
            </button>
        </div>
    );
};

export default Toast;
