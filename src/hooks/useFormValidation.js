import { useState, useCallback } from 'react';

const validators = {
  required: (v) => (v && v.toString().trim().length > 0) || 'This field is required',
  email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) || 'Please enter a valid email',
  phone: (v) => /^[+]?[\d\s()-]{10,15}$/.test(v) || 'Please enter a valid phone number',
  minLength: (min) => (v) => (v && v.length >= min) || `Minimum ${min} characters required`,
};

export default function useFormValidation(fields) {
  const [values, setValues] = useState(() => {
    const initial = {};
    fields.forEach((f) => { initial[f.name] = ''; });
    return initial;
  });

  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const validateField = useCallback((name, value) => {
    const field = fields.find((f) => f.name === name);
    if (!field || !field.validation) return '';
    for (const rule of field.validation) {
      if (typeof rule === 'function') {
        const result = rule(value, values);
        if (typeof result === 'string') return result;
      }
    }
    return '';
  }, [fields, values]);

  const handleChange = useCallback((name, value) => {
    setValues((prev) => ({ ...prev, [name]: value }));
    if (touched[name]) {
      setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
    }
  }, [touched, validateField]);

  const handleBlur = useCallback((name) => {
    setTouched((prev) => ({ ...prev, [name]: true }));
    setErrors((prev) => ({ ...prev, [name]: validateField(name, values[name]) }));
  }, [validateField, values]);

  const validateAll = useCallback(() => {
    const newErrors = {};
    fields.forEach((field) => {
      newErrors[field.name] = validateField(field.name, values[field.name]);
    });
    setErrors(newErrors);
    setTouched(Object.fromEntries(fields.map((f) => [f.name, true])));
    return Object.values(newErrors).every((e) => !e);
  }, [fields, validateField, values]);

  const handleSubmit = useCallback(async (onSubmit) => {
    if (!validateAll()) return;
    setSubmitting(true);
    try {
      await onSubmit(values);
    } finally {
      setSubmitting(false);
    }
  }, [validateAll, values]);

  const reset = useCallback(() => {
    const initial = {};
    fields.forEach((f) => { initial[f.name] = ''; });
    setValues(initial);
    setErrors({});
    setTouched({});
    setSubmitting(false);
  }, [fields]);

  return {
    values, errors, touched, submitting,
    handleChange, handleBlur, handleSubmit, reset, setSubmitting,
  };
}

export { validators };
