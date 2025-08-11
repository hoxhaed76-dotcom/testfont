/**
 * Dev-only auto auth helper (no-op).
 * Zëvendësoje me auto-login nëse do (p.sh. signInWithEmailAndPassword)
 * ose përdor emulatorët e Firebase. Për momentin thjesht logon.
 */
export default function autoDevAuth() {
  if (__DEV__) {
    console.log('[autoDevAuth] dev helper loaded (no-op)');
  }
}
