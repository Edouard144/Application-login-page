export async function mockSignUp({ fullName, email }) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (email.endsWith('@example.com')) {
        reject(new Error('This email domain is not allowed.'));
      } else {
        resolve({ user: { fullName, email } });
      }
    }, 800);
  });
}


