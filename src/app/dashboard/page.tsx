import { redirect } from 'next/navigation';

// This page will redirect to the learner dashboard by default.
export default function DashboardPage() {
  redirect('/dashboard/learner');
}
