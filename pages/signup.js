import { useState } from 'react';
import SignUpForm from '../components/SignUpForm';
import Success from '../components/Success';
import styles from '../styles/SignupPage.module.css';

export default function SignUpPage() {
  const [submittedUser, setSubmittedUser] = useState(null);
  return (
    <main className={styles.container}>
      {!submittedUser ? (
        <SignUpForm onSuccess={setSubmittedUser} />
      ) : (
        <Success name={submittedUser.fullName} />
      )}
    </main>
  );
}


