'use client';

import { useEffect } from 'react';

interface ToastProps {
  message: string;
  type?: 'success' | 'error';
  isVisible: boolean;
  onClose: () => void;
}

export default function Toast({ message, type = 'success', isVisible, onClose }: ToastProps) {
  useEffect(() => {
    // Errors stay until dismissed: they can carry the phone number to call instead.
    if (isVisible && type === 'success') {
      const timer = setTimeout(() => {
        onClose();
      }, 4000);
      
      return () => clearTimeout(timer);
    }
  }, [isVisible, type, onClose]);

  if (!isVisible) return null;

  return (
    <div className={type === 'success' ? 'toast' : 'toast toast--error'} role={type === 'success' ? 'status' : 'alert'}>
      <p style={{ flex: 1 }}>{message}</p>
      <button type="button" onClick={onClose} aria-label="Close notification">Close</button>
    </div>
  );
}
