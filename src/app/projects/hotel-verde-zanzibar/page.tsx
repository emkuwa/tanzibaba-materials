import { redirect } from 'next/navigation';

// Historical case-study claims are not published without documentary evidence.
export default function LegacyProjectPage() {
  redirect('/projects');
}
