import { useState } from 'react';
import HeadcountForm from './HeadcountForm';
import ApprovalsForm from './ApprovalsForm';

export default function App() {
  const [page, setPage] = useState<'headcount' | 'approvals'>('headcount');

  return page === 'approvals'
    ? <ApprovalsForm onNavigate={(p) => setPage(p as 'headcount' | 'approvals')} />
    : <HeadcountForm onNavigate={(p) => setPage(p as 'headcount' | 'approvals')} />;
}
