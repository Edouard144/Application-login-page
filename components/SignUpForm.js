import { useEffect, useMemo, useState } from 'react';
import styles from '../styles/SignUpForm.module.css';
import { mockSignUp } from '../utils/mockApi';

function getPasswordStrength(pwd) {
  let score = 0;
  if (!pwd) return 0;
  if (pwd.length >= 6) score++;
  if (pwd.length >= 10) score++;
  if (/[A-Z]/.test(pwd)) score++;
  if (/[0-9]/.test(pwd)) score++;
  if (/[^A-Za-z0-9]/.test(pwd)) score++;
  return Math.min(score, 4);
}

export default function SignUpForm({ onSuccess }) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [acceptTerms, setAcceptTerms] = useState(false);

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [touched, setTouched] = useState({});

  const passwordStrength = useMemo(() => getPasswordStrength(password), [password]);

  function validate(values) {
    const newErrors = {};
    if (!values.fullName) newErrors.fullName = 'Full name is required';
    if (!values.email) {
      newErrors.email = 'Email is required';
    } else if (!/^\S+@\S+\.\S+$/.test(values.email)) {
      newErrors.email = 'Enter a valid email';
    }
    if (!values.password) {
      newErrors.password = 'Password is required';
    } else if (values.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }
    if (!values.confirmPassword) {
      newErrors.confirmPassword = 'Confirm your password';
    } else if (values.confirmPassword !== values.password) {
      newErrors.confirmPassword = 'Passwords do not match';
    }
    if (!values.acceptTerms) {
      newErrors.acceptTerms = 'You must accept the terms';
    }
    return newErrors;
  }

  useEffect(() => {
    const v = validate({ fullName, email, password, confirmPassword, acceptTerms });
    setErrors(v);
  }, [fullName, email, password, confirmPassword, acceptTerms]);

  const isFormValid =
    Object.keys(errors).length === 0 &&
    fullName &&
    email &&
    password &&
    confirmPassword &&
    acceptTerms;

  async function handleSubmit(e) {
    e.preventDefault();
    const v = validate({ fullName, email, password, confirmPassword, acceptTerms });
    setErrors(v);
    if (Object.keys(v).length > 0) return;
    setIsSubmitting(true);
    try {
      const result = await mockSignUp({ fullName, email });
      onSuccess(result.user);
    } catch (err) {
      setErrors((prev) => ({ ...prev, api: err.message || 'Something went wrong' }));
    } finally {
      setIsSubmitting(false);
    }
  }

  function markTouched(field) {
    setTouched((prev) => ({ ...prev, [field]: true }));
  }

  return (
    <section className={styles.card} aria-live="polite">
      <h1 className={styles.title}>Create your account</h1>
      <form className={styles.form} onSubmit={handleSubmit} noValidate>
        <div className={styles.field}>
          <label htmlFor="fullName" className={styles.label}>Full Name</label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            onBlur={() => markTouched('fullName')}
            aria-invalid={Boolean(errors.fullName) || undefined}
            aria-describedby="fullName-error"
            className={styles.input}
            placeholder="Jane Doe"
            autoComplete="name"
          />
          {touched.fullName && errors.fullName && (
            <p id="fullName-error" className={styles.error}>{errors.fullName}</p>
          )}
        </div>

        <div className={styles.field}>
          <label htmlFor="email" className={styles.label}>Email</label>
          <input
            id="email"
            name="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            onBlur={() => markTouched('email')}
            aria-invalid={Boolean(errors.email) || undefined}
            aria-describedby="email-error"
            className={styles.input}
            placeholder="jane@example.com"
            autoComplete="email"
          />
          {touched.email && errors.email && (
            <p id="email-error" className={styles.error}>{errors.email}</p>
          )}
        </div>

        <div className={styles.field}>
          <label htmlFor="password" className={styles.label}>Password</label>
          <input
            id="password"
            name="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onBlur={() => markTouched('password')}
            aria-invalid={Boolean(errors.password) || undefined}
            aria-describedby="password-error password-strength"
            className={styles.input}
            placeholder="••••••"
            autoComplete="new-password"
          />
          <div id="password-strength" className={styles.strength} aria-hidden={password.length === 0}>
            <div className={styles.meter} data-score={passwordStrength} />
            <span className={styles.strengthLabel}>
              {password.length === 0
                ? ''
                : passwordStrength <= 1
                ? 'Weak'
                : passwordStrength === 2
                ? 'Fair'
                : passwordStrength === 3
                ? 'Good'
                : 'Strong'}
            </span>
          </div>
          {touched.password && errors.password && (
            <p id="password-error" className={styles.error}>{errors.password}</p>
          )}
        </div>

        <div className={styles.field}>
          <label htmlFor="confirmPassword" className={styles.label}>Confirm Password</label>
          <input
            id="confirmPassword"
            name="confirmPassword"
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            onBlur={() => markTouched('confirmPassword')}
            aria-invalid={Boolean(errors.confirmPassword) || undefined}
            aria-describedby="confirmPassword-error"
            className={styles.input}
            placeholder="••••••"
            autoComplete="new-password"
          />
          {touched.confirmPassword && errors.confirmPassword && (
            <p id="confirmPassword-error" className={styles.error}>{errors.confirmPassword}</p>
          )}
        </div>

        <div className={styles.checkboxRow}>
          <input
            id="acceptTerms"
            name="acceptTerms"
            type="checkbox"
            checked={acceptTerms}
            onChange={(e) => setAcceptTerms(e.target.checked)}
            onBlur={() => markTouched('acceptTerms')}
            aria-invalid={Boolean(errors.acceptTerms) || undefined}
            aria-describedby="acceptTerms-error"
            className={styles.checkbox}
          />
          <label htmlFor="acceptTerms" className={styles.checkboxLabel}>I agree to the Terms</label>
        </div>
        {touched.acceptTerms && errors.acceptTerms && (
          <p id="acceptTerms-error" className={styles.error}>{errors.acceptTerms}</p>
        )}

        {errors.api && <p className={styles.error}>{errors.api}</p>}

        <button
          type="submit"
          className={styles.submit}
          disabled={!isFormValid || isSubmitting}
          aria-busy={isSubmitting}
        >
          {isSubmitting ? 'Creating account…' : 'Create account'}
        </button>
      </form>
    </section>
  );
}


