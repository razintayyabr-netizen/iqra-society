import { notFound, redirect } from 'next/navigation';
import { CAUSES, isDonationAmount } from '@/lib/site';

export default function DonationLink({ params }: { params: { selection: string[] } }) {
  const [cause, amount, ...rest] = params.selection;
  if (rest.length || !CAUSES.some(item => item.id === cause)) notFound();
  if (amount !== undefined && !isDonationAmount(amount)) notFound();
  const query = new URLSearchParams({ cause });
  if (amount !== undefined) query.set('amount', String(Number(amount)));
  redirect(`/donate?${query.toString()}#donate-form`);
}
