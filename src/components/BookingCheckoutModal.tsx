import { FormEvent, useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Building2,
  CalendarDays,
  Check,
  CheckCircle2,
  Clock,
  CreditCard,
  Download,
  ExternalLink,
  FileText,
  Landmark,
  Loader2,
  Lock,
  Mail,
  Printer,
  ShieldCheck,
  Users,
  Wallet,
  X,
} from 'lucide-react';
import { COHORT_DATES, CohortDate, Course, DELIVERY_OPTIONS } from '../data/trainingData';

export type PaymentMethod = 'card' | 'bacs' | 'paypal';

export interface DelegateEntry {
  name: string;
  email: string;
}

export interface BookingReceipt {
  reference: string;
  issuedAt: string;
  courseId: string;
  courseTitle: string;
  trackLabel: string;
  duration: string;
  level: string;
  cohortDate: string;
  format: string;
  sessionHours: string;
  delegates: number;
  additionalDelegates: DelegateEntry[];
  delegatesConfirmedLater: boolean;
  unitPriceGbp: number;
  subtotalGbp: number;
  vatGbp: number;
  totalGbp: number;
  fullName: string;
  email: string;
  phone: string;
  company: string;
  poNumber: string;
  billingEmail: string;
  notes: string;
  paymentMethod: PaymentMethod;
  paymentStatusLabel: string;
  paymentMethodLabel: string;
  paymentBadgeTone: 'paid' | 'pending' | 'invoice';
  notifiedViaFormspree: boolean;
}

interface BookingCheckoutModalProps {
  course: Course | null;
  initialCohort?: CohortDate | null;
  initialDelivery?: string;
  initialReceipt?: BookingReceipt | null;
  onClose: () => void;
  onRequestBespoke: (courseId: string) => void;
}

export const BOOKINGS_STORAGE_KEY = 'datics_bookings_v1';
export const PENDING_STRIPE_STORAGE_KEY = 'datics_pending_stripe_booking_v1';
const RECIPIENT_EMAIL = 'info@datics.co.uk';
const VAT_RATE = 0.2;
const SESSION_HOURS = '09:30–16:30 GMT/BST (with regular lab breaks)';

function getFormspreeEndpoint(): string {
  const raw = (import.meta.env.VITE_FORMSPREE_ENDPOINT as string | undefined)?.trim() || '';
  return raw.startsWith('https://formspree.io/') ? raw : '';
}

const DEFAULT_STRIPE_TEST_LINK = 'https://buy.stripe.com/test_eVqaEZgqoe9GbsR06sao800';

function getStripeCheckoutUrl(): string {
  const raw = (import.meta.env.VITE_STRIPE_CHECKOUT_URL as string | undefined)?.trim() || '';
  if (raw.startsWith('https://buy.stripe.com/') || raw.startsWith('https://checkout.stripe.com/')) {
    return raw;
  }
  return DEFAULT_STRIPE_TEST_LINK;
}

function formatGbp(amount: number): string {
  return `£${amount.toLocaleString('en-GB', {
    minimumFractionDigits: amount % 1 === 0 ? 0 : 2,
    maximumFractionDigits: 2,
  })}`;
}

function generateBookingRef(): string {
  const year = new Date().getFullYear();
  const suffix = String(Date.now()).slice(-5);
  return `DT-${year}-${suffix}`;
}

function buildReceiptText(receipt: BookingReceipt, course: Course): string {
  const lines: string[] = [
    'DATICS.CO.UK — BOOKING CONFIRMATION & PAYMENT RECEIPT',
    '=====================================================',
    `Booking Reference : ${receipt.reference}`,
    `Issued Date       : ${receipt.issuedAt}`,
    `Payment Status    : ${receipt.paymentStatusLabel}`,
    `Payment Method    : ${receipt.paymentMethodLabel}`,
    '',
    'DELEGATE / BUYER DETAILS',
    '------------------------',
    `Name              : ${receipt.fullName}`,
    `Email             : ${receipt.email}`,
  ];
  if (receipt.phone) lines.push(`Phone             : ${receipt.phone}`);
  if (receipt.company) lines.push(`Organisation      : ${receipt.company}`);
  if (receipt.poNumber) lines.push(`PO Number         : ${receipt.poNumber}`);
  if (receipt.billingEmail && receipt.billingEmail !== receipt.email) {
    lines.push(`Billing Email     : ${receipt.billingEmail}`);
  }
  if (receipt.delegates > 1) {
    lines.push('', 'DELEGATE ROSTER', '---------------');
    lines.push(`  1. ${receipt.fullName} <${receipt.email}> (Lead / Buyer)`);
    if (receipt.delegatesConfirmedLater) {
      lines.push(`  Additional delegates (${receipt.delegates - 1}): To be confirmed before course start.`);
    } else {
      receipt.additionalDelegates.forEach((d, idx) => {
        lines.push(`  ${idx + 2}. ${d.name} <${d.email}>`);
      });
    }
  }

  lines.push(
    '',
    'COURSE & SCHEDULE SUMMARY',
    '-------------------------',
    `Course            : ${receipt.courseTitle} (${receipt.level})`,
    `Duration          : ${receipt.duration}`,
    `Cohort Date       : ${receipt.cohortDate}`,
    `Delivery Format   : ${receipt.format}`,
    `Session Hours     : ${receipt.sessionHours}`,
    `Delegates         : ${receipt.delegates}`,
    '',
    'PAYMENT BREAKDOWN',
    '-----------------',
    `Course Fee (${receipt.delegates} x ${formatGbp(receipt.unitPriceGbp)} ex. VAT) : ${formatGbp(receipt.subtotalGbp)}`,
    `UK VAT (20%)                                : ${formatGbp(receipt.vatGbp)}`,
    `Total (inc. VAT)                            : ${formatGbp(receipt.totalGbp)}`,
    '',
    'FULL TRAINING SCHEDULE',
    '----------------------'
  );

  course.syllabus.forEach((day) => {
    lines.push(`${day.day}: ${day.title}`);
    day.topics.forEach((topic) => {
      lines.push(`  - ${topic}`);
    });
    lines.push('');
  });

  lines.push('INCLUDED WITH YOUR BOOKING', '--------------------------');
  course.includedAssets.forEach((asset) => {
    lines.push(`  - ${asset}`);
  });

  if (receipt.notes) {
    lines.push('', 'DELEGATE NOTES', '--------------', receipt.notes);
  }

  lines.push(
    '',
    'PREREQUISITES',
    '-------------',
    course.prerequisites,
    '',
    'CONTACT',
    '-------',
    `Datics Consulting Ltd · ${RECIPIENT_EMAIL} · 07519084587`,
    'Registered in England & Wales. All fees include 20% UK VAT on the total above.'
  );

  return lines.join('\n');
}

function buildBookingMailtoUrl(receipt: BookingReceipt): string {
  const subject = `[${receipt.reference}] Booking Confirmation — ${receipt.courseTitle}`;
  const body = [
    `Booking Reference: ${receipt.reference}`,
    `Payment Status: ${receipt.paymentStatusLabel}`,
    `Payment Method: ${receipt.paymentMethodLabel}`,
    `Name: ${receipt.fullName}`,
    `Email: ${receipt.email}`,
    receipt.company ? `Organisation: ${receipt.company}` : '',
    receipt.poNumber ? `PO Number: ${receipt.poNumber}` : '',
    `Course: ${receipt.courseTitle} (${receipt.duration})`,
    `Cohort Date: ${receipt.cohortDate}`,
    `Delivery Format: ${receipt.format}`,
    `Delegates: ${receipt.delegates}`,
    receipt.delegates > 1
      ? receipt.delegatesConfirmedLater
        ? `Additional Delegates: To be confirmed (${receipt.delegates - 1})`
        : `Additional Delegates:\n${receipt.additionalDelegates.map((d, idx) => `  ${idx + 2}. ${d.name} (${d.email})`).join('\n')}`
      : '',
    `Subtotal (ex. VAT): ${formatGbp(receipt.subtotalGbp)}`,
    `UK VAT (20%): ${formatGbp(receipt.vatGbp)}`,
    `Total (inc. VAT): ${formatGbp(receipt.totalGbp)}`,
    receipt.notes ? `\nNotes:\n${receipt.notes}` : '',
  ]
    .filter(Boolean)
    .join('\n');

  return `mailto:${RECIPIENT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export default function BookingCheckoutModal({
  course,
  initialCohort,
  initialDelivery,
  initialReceipt,
  onClose,
  onRequestBespoke,
}: BookingCheckoutModalProps) {
  const [step, setStep] = useState<'details' | 'payment' | 'receipt'>('details');
  const [dateMode, setDateMode] = useState<'cohort' | 'calendar'>('cohort');
  const [selectedCohortId, setSelectedCohortId] = useState<string>('flexible');
  const [customDate, setCustomDate] = useState<string>('');
  const [deliveryFormat, setDeliveryFormat] = useState<string>(DELIVERY_OPTIONS[0]);
  const [delegates, setDelegates] = useState<number>(1);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [company, setCompany] = useState('');
  const [notes, setNotes] = useState('');
  const [honeypot, setHoneypot] = useState('');

  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('card');
  const [cardholderName, setCardholderName] = useState('');
  const [requestInvoice, setRequestInvoice] = useState(false);
  const [poNumber, setPoNumber] = useState('');
  const [billingEmail, setBillingEmail] = useState('');
  const [additionalDelegates, setAdditionalDelegates] = useState<DelegateEntry[]>([]);
  const [confirmDelegatesLater, setConfirmDelegatesLater] = useState(false);

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isProcessing, setIsProcessing] = useState(false);
  const [openedStripe, setOpenedStripe] = useState(false);
  const [stripePaymentConfirmed, setStripePaymentConfirmed] = useState(false);
  const [receipt, setReceipt] = useState<BookingReceipt | null>(null);

  const formspreeEndpoint = getFormspreeEndpoint();
  const stripeCheckoutUrl = getStripeCheckoutUrl();
  const isStripeTestLink = stripeCheckoutUrl.includes('/test_');

  const courseCohorts = useMemo(() => {
    if (!course) return [];
    return COHORT_DATES.filter((c) => c.courseId === course.id);
  }, [course]);

  useEffect(() => {
    if (!course) return;
    if (initialReceipt && initialReceipt.courseId === course.id) {
      setReceipt(initialReceipt);
      setStep('receipt');
      setErrors({});
      setIsProcessing(false);
      return;
    }
    setStep('details');
    setErrors({});
    setReceipt(null);
    setIsProcessing(false);
    setOpenedStripe(false);
    setStripePaymentConfirmed(false);
    setDelegates(1);
    setPaymentMethod('card');
    setRequestInvoice(false);
    setAdditionalDelegates([]);
    setConfirmDelegatesLater(false);
    setHoneypot('');
    setCustomDate('');

    if (initialCohort && initialCohort.courseId === course.id) {
      setDateMode('cohort');
      setSelectedCohortId(initialCohort.id);
      setDeliveryFormat(
        initialCohort.format === 'Live Online (Zoom)'
          ? 'Live Online Training (Zoom)'
          : 'Live Online Training (Microsoft Teams)'
      );
    } else if (courseCohorts.length > 0) {
      setDateMode('cohort');
      setSelectedCohortId(courseCohorts[0].id);
      setDeliveryFormat(
        courseCohorts[0].format === 'Live Online (Zoom)'
          ? 'Live Online Training (Zoom)'
          : 'Live Online Training (Microsoft Teams)'
      );
    } else {
      setDateMode('calendar');
      setSelectedCohortId('flexible');
      setDeliveryFormat(initialDelivery || DELIVERY_OPTIONS[0]);
    }
  }, [course, initialCohort, initialDelivery, initialReceipt, courseCohorts]);

  useEffect(() => {
    if (!course) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !isProcessing) onClose();
    };
    window.addEventListener('keydown', handleKey);
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = originalOverflow;
    };
  }, [course, isProcessing, onClose]);

  if (!course) return null;

  const todayIso = new Date().toISOString().split('T')[0];
  const selectedCohort =
    dateMode === 'cohort' ? courseCohorts.find((c) => c.id === selectedCohortId) ?? null : null;
  const maxDelegates = selectedCohort ? Math.max(1, Math.min(10, selectedCohort.seatsLeft)) : 10;
  const safeDelegates = Math.min(Math.max(1, delegates), maxDelegates);
  const unitPriceGbp = selectedCohort ? selectedCohort.priceGbp : course.priceGbp;
  const subtotalGbp = unitPriceGbp * safeDelegates;
  const vatGbp = Math.round(subtotalGbp * VAT_RATE * 100) / 100;
  const totalGbp = Math.round((subtotalGbp + vatGbp) * 100) / 100;

  const formattedCustomDate = customDate
    ? new Date(`${customDate}T00:00:00`).toLocaleDateString('en-GB', {
        weekday: 'short',
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      })
    : '';

  const cohortLabel =
    dateMode === 'calendar'
      ? formattedCustomDate
        ? `${formattedCustomDate} (Preferred date · subject to confirmation)`
        : 'Calendar date not yet selected'
      : selectedCohort
      ? `${selectedCohort.dateRange} (${selectedCohort.format})`
      : 'Flexible / Next available date';

  const validateDetails = () => {
    const next: Record<string, string> = {};
    if (dateMode === 'calendar') {
      if (!customDate) {
        next.customDate = 'Please pick a preferred training start date from the calendar.';
      } else if (customDate < todayIso) {
        next.customDate = 'Please choose today or a future date.';
      }
    }
    if (fullName.trim().length < 2) {
      next.fullName = 'Please enter the delegate or buyer full name.';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.trim())) {
      next.email = 'Please enter a valid email address for your receipt and joining link.';
    }
    if (requestInvoice) {
      if (company.trim().length < 2) {
        next.company = 'Please enter your organisation name for Company Invoice / PO details.';
      }
      if (!emailPattern.test((billingEmail.trim() || email.trim()))) {
        next.billingEmail = 'Please enter a valid accounts / billing email address.';
      }
    }
    const extraCount = Math.max(0, safeDelegates - 1);
    if (extraCount > 0 && !confirmDelegatesLater) {
      for (let i = 0; i < extraCount; i += 1) {
        const entry = additionalDelegates[i] ?? { name: '', email: '' };
        if (entry.name.trim().length < 2) {
          next[`delegateName_${i}`] = `Please enter Delegate ${i + 2}'s full name.`;
        }
        if (!emailPattern.test(entry.email.trim())) {
          next[`delegateEmail_${i}`] = `Please enter a valid email for Delegate ${i + 2}.`;
        }
      }
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleContinueToPayment = (e: FormEvent) => {
    e.preventDefault();
    if (!validateDetails()) return;
    if (!cardholderName.trim()) setCardholderName(fullName.trim());
    if (!billingEmail.trim()) setBillingEmail(email.trim());
    setErrors({});
    setStep('payment');
  };

  const validatePayment = () => {
    const next: Record<string, string> = {};
    if (paymentMethod === 'card' && cardholderName.trim().length < 2) {
      next.cardholderName = 'Please enter the name on the card.';
    }
    if (paymentMethod === 'card' && stripeCheckoutUrl && !stripePaymentConfirmed) {
      next.stripePayment = 'Please complete your payment in Stripe and tick the confirmation box before generating your receipt.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const savePendingStripeBooking = () => {
    const reference = generateBookingRef();
    const issuedAt = new Date().toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
    const extraCount = Math.max(0, safeDelegates - 1);
    const cleanedAdditionalDelegates: DelegateEntry[] =
      extraCount > 0 && !confirmDelegatesLater
        ? Array.from({ length: extraCount }, (_, i) => ({
            name: (additionalDelegates[i]?.name ?? '').trim(),
            email: (additionalDelegates[i]?.email ?? '').trim(),
          }))
        : [];
    const safeCardholder = (cardholderName.trim() || fullName.trim());
    let paymentMethodLabel = isStripeTestLink
      ? `Debit / Credit Card via Stripe Test Checkout (${safeCardholder})`
      : `Debit / Credit Card via Stripe Checkout (${safeCardholder})`;
    if (requestInvoice && poNumber.trim()) {
      paymentMethodLabel += ` · PO: ${poNumber.trim()}`;
    }

    const pendingReceipt: BookingReceipt = {
      reference,
      issuedAt,
      courseId: course.id,
      courseTitle: course.title,
      trackLabel: course.trackLabel,
      duration: course.duration,
      level: course.level,
      cohortDate: cohortLabel,
      format: deliveryFormat,
      sessionHours: SESSION_HOURS,
      delegates: safeDelegates,
      additionalDelegates: cleanedAdditionalDelegates,
      delegatesConfirmedLater: extraCount > 0 && confirmDelegatesLater,
      unitPriceGbp,
      subtotalGbp,
      vatGbp,
      totalGbp,
      fullName: fullName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      company: company.trim(),
      poNumber: poNumber.trim(),
      billingEmail: billingEmail.trim() || email.trim(),
      notes: notes.trim(),
      paymentMethod: 'card',
      paymentStatusLabel: isStripeTestLink
        ? 'Booking Confirmed — Paid via Stripe Test Checkout'
        : 'Booking Confirmed — Paid via Stripe Checkout (subject to verification)',
      paymentMethodLabel,
      paymentBadgeTone: 'invoice',
      notifiedViaFormspree: false,
    };

    try {
      window.localStorage.setItem(PENDING_STRIPE_STORAGE_KEY, JSON.stringify(pendingReceipt));
    } catch {
      // Ignore storage quota issues
    }
    setOpenedStripe(true);
  };

  const handleCompleteBooking = async (e: FormEvent) => {
    e.preventDefault();
    if (honeypot.trim().length > 0) return;
    if (!validatePayment()) return;

    setIsProcessing(true);
    const reference = generateBookingRef();
    const issuedAt = new Date().toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });

    let paymentStatusLabel = stripeCheckoutUrl
      ? isStripeTestLink
        ? 'Booking Confirmed — Paid via Stripe Test Checkout'
        : 'Booking Confirmed — Paid via Stripe Checkout (subject to verification)'
      : 'Paid — Card (Demo Preview)';
    let paymentMethodLabel = stripeCheckoutUrl
      ? isStripeTestLink
        ? `Debit / Credit Card via Stripe Test Checkout (${cardholderName.trim()})`
        : `Debit / Credit Card via Stripe Checkout (${cardholderName.trim()})`
      : `Debit / Credit Card (Demo Preview · ${cardholderName.trim()})`;
    let paymentBadgeTone: BookingReceipt['paymentBadgeTone'] = stripeCheckoutUrl ? 'invoice' : 'paid';

    if (paymentMethod === 'bacs') {
      paymentStatusLabel = 'Confirmed — Awaiting Bank Transfer (BACS)';
      paymentMethodLabel = `UK Bank Transfer (Ref: ${reference})`;
      paymentBadgeTone = 'pending';
    } else if (paymentMethod === 'paypal') {
      paymentStatusLabel = 'Paid — PayPal (Demo Preview)';
      paymentMethodLabel = 'PayPal (Demo Preview)';
      paymentBadgeTone = 'paid';
    }

    if (requestInvoice && poNumber.trim()) {
      paymentMethodLabel += ` · PO: ${poNumber.trim()}`;
    }

    const extraCount = Math.max(0, safeDelegates - 1);
    const cleanedAdditionalDelegates: DelegateEntry[] =
      extraCount > 0 && !confirmDelegatesLater
        ? Array.from({ length: extraCount }, (_, i) => ({
            name: (additionalDelegates[i]?.name ?? '').trim(),
            email: (additionalDelegates[i]?.email ?? '').trim(),
          }))
        : [];

    const newReceipt: BookingReceipt = {
      reference,
      issuedAt,
      courseId: course.id,
      courseTitle: course.title,
      trackLabel: course.trackLabel,
      duration: course.duration,
      level: course.level,
      cohortDate: cohortLabel,
      format: deliveryFormat,
      sessionHours: SESSION_HOURS,
      delegates: safeDelegates,
      additionalDelegates: cleanedAdditionalDelegates,
      delegatesConfirmedLater: extraCount > 0 && confirmDelegatesLater,
      unitPriceGbp,
      subtotalGbp,
      vatGbp,
      totalGbp,
      fullName: fullName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      company: company.trim(),
      poNumber: poNumber.trim(),
      billingEmail: billingEmail.trim() || email.trim(),
      notes: notes.trim(),
      paymentMethod,
      paymentStatusLabel,
      paymentMethodLabel,
      paymentBadgeTone,
      notifiedViaFormspree: false,
    };

    // Brief realistic processing delay for clear feedback
    await new Promise((resolve) => setTimeout(resolve, 650));

    // Optionally notify info@datics.co.uk via Formspree with non-sensitive booking fields only
    if (formspreeEndpoint) {
      try {
        const res = await fetch(formspreeEndpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            _subject: `[${newReceipt.reference}] Training Booking — ${newReceipt.courseTitle}`,
            _replyto: newReceipt.email,
            reference: newReceipt.reference,
            paymentStatus: newReceipt.paymentStatusLabel,
            paymentMethod: newReceipt.paymentMethodLabel,
            fullName: newReceipt.fullName,
            email: newReceipt.email,
            phone: newReceipt.phone || 'Not provided',
            company: newReceipt.company || 'Not provided',
            poNumber: newReceipt.poNumber || 'None',
            course: newReceipt.courseTitle,
            cohortDate: newReceipt.cohortDate,
            deliveryFormat: newReceipt.format,
            delegates: newReceipt.delegates,
            additionalDelegates:
              newReceipt.delegates > 1
                ? newReceipt.delegatesConfirmedLater
                  ? `To be confirmed (${newReceipt.delegates - 1})`
                  : newReceipt.additionalDelegates.map((d, idx) => `${idx + 2}. ${d.name} <${d.email}>`).join('; ')
                : 'None',
            subtotalExVat: formatGbp(newReceipt.subtotalGbp),
            vat20: formatGbp(newReceipt.vatGbp),
            totalIncVat: formatGbp(newReceipt.totalGbp),
            notes: newReceipt.notes || 'None',
          }),
        });
        if (res.ok) {
          newReceipt.notifiedViaFormspree = true;
        }
      } catch {
        // Keep booking receipt available even if email webhook fails
      }
    }

    // Persist receipt metadata only (never any card number or CVV)
    try {
      const existingRaw = window.localStorage.getItem(BOOKINGS_STORAGE_KEY);
      const existing = existingRaw ? (JSON.parse(existingRaw) as BookingReceipt[]) : [];
      window.localStorage.setItem(
        BOOKINGS_STORAGE_KEY,
        JSON.stringify([newReceipt, ...existing].slice(0, 10))
      );
    } catch {
      // Ignore storage quota issues
    }

    setReceipt(newReceipt);
    setIsProcessing(false);
    setStep('receipt');
  };

  const handleDownloadReceipt = () => {
    if (!receipt) return;
    const text = buildReceiptText(receipt, course);
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Datics-Receipt-${receipt.reference}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handlePrint = () => {
    window.print();
  };

  const stepsMeta = [
    { id: 'details', label: '1. Booking Details' },
    { id: 'payment', label: '2. Payment Method' },
    { id: 'receipt', label: '3. Receipt & Schedule' },
  ] as const;

  const badgeStyles: Record<BookingReceipt['paymentBadgeTone'], string> = {
    paid: 'bg-emerald-50 text-emerald-800 border-emerald-300',
    pending: 'bg-amber-50 text-amber-900 border-amber-300',
    invoice: 'bg-sky-50 text-sky-900 border-sky-300',
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-0 sm:p-4 md:p-6 print:static print:p-0 print:block"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#0F2942]/55 backdrop-blur-xs print:hidden"
        onClick={() => {
          if (!isProcessing) onClose();
        }}
        aria-hidden="true"
      />

      {/* Modal panel */}
      <div className="relative z-10 w-full max-w-4xl max-h-screen sm:max-h-[92vh] bg-white sm:rounded-2xl shadow-2xl border border-slate-200 flex flex-col overflow-hidden print:max-w-none print:max-h-none print:rounded-none print:shadow-none print:border-0">
        {/* Top bar */}
        <div className="bg-[#0F2942] text-white px-5 sm:px-8 py-5 flex items-start justify-between gap-4 shrink-0 print:bg-white print:text-[#0F2942] print:border-b print:border-slate-300 print:px-0">
          <div>
            <p className="text-xs font-semibold text-sky-200 print:text-sky-800">
              <span>{course.trackLabel}</span>
              <span aria-hidden="true" className="mx-2 text-sky-400/70">·</span>
              <span>{course.duration}</span>
              <span aria-hidden="true" className="mx-2 text-sky-400/70">·</span>
              <span>{course.level}</span>
            </p>
            <h2
              id="booking-modal-title"
              className="font-display text-xl sm:text-2xl font-bold tracking-tight mt-0.5"
            >
              {step === 'receipt' ? 'Booking Confirmation & Receipt' : `Book ${course.title}`}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            disabled={isProcessing}
            aria-label="Close booking checkout"
            className="inline-flex items-center justify-center w-10 h-10 rounded-lg text-slate-200 hover:text-white hover:bg-white/10 disabled:opacity-50 transition-colors shrink-0 cursor-pointer print:hidden"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Stepper */}
        <div
          className="bg-slate-50 border-b border-slate-200 px-5 sm:px-8 py-3 flex flex-wrap items-center gap-x-6 gap-y-2 shrink-0 print:hidden"
          aria-label="Booking progress"
        >
          {stepsMeta.map((item, idx) => {
            const currentIdx = stepsMeta.findIndex((s) => s.id === step);
            const isDone = idx < currentIdx || step === 'receipt';
            const isCurrent = item.id === step;
            return (
              <div
                key={item.id}
                className={`flex items-center gap-2 text-xs font-semibold ${
                  isCurrent
                    ? 'text-[#0F2942]'
                    : isDone
                    ? 'text-sky-800'
                    : 'text-slate-500'
                }`}
              >
                <span
                  className={`inline-flex items-center justify-center w-5 h-5 rounded-full text-[11px] font-bold border ${
                    isCurrent
                      ? 'bg-[#0F2942] border-[#0F2942] text-white'
                      : isDone
                      ? 'bg-sky-100 border-sky-600 text-sky-900'
                      : 'bg-white border-slate-300 text-slate-500'
                  }`}
                >
                  {isDone && !isCurrent ? <Check className="w-3 h-3" aria-hidden="true" /> : idx + 1}
                </span>
                <span>{item.label.replace(/^\d+\.\s*/, '')}</span>
              </div>
            );
          })}
        </div>

        {/* Scrollable body */}
        <div className="flex-1 overflow-y-auto px-5 sm:px-8 py-6 sm:py-8 print:overflow-visible print:px-0 print:py-6">
          {step === 'details' && (
            <form onSubmit={handleContinueToPayment} noValidate className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-7 space-y-5">
                <div className="space-y-3">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <p className="text-sm font-medium text-slate-800">Training date</p>
                    <div
                      className="inline-flex p-1 bg-slate-100 border border-slate-200 rounded-lg w-fit"
                      role="radiogroup"
                      aria-label="Choose how to select your training date"
                    >
                      <button
                        type="button"
                        role="radio"
                        aria-checked={dateMode === 'cohort'}
                        onClick={() => {
                          setDateMode('cohort');
                          if (errors.customDate) setErrors((prev) => ({ ...prev, customDate: '' }));
                        }}
                        className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                          dateMode === 'cohort'
                            ? 'bg-[#0F2942] text-white font-semibold shadow-xs'
                            : 'text-slate-700 hover:text-[#0F2942]'
                        }`}
                      >
                        Cohort date
                      </button>
                      <button
                        type="button"
                        role="radio"
                        aria-checked={dateMode === 'calendar'}
                        onClick={() => {
                          setDateMode('calendar');
                        }}
                        className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                          dateMode === 'calendar'
                            ? 'bg-[#0F2942] text-white font-semibold shadow-xs'
                            : 'text-slate-700 hover:text-[#0F2942]'
                        }`}
                      >
                        Pick from calendar
                      </button>
                    </div>
                  </div>

                  {dateMode === 'cohort' ? (
                    <div>
                      <label htmlFor="bk-cohort" className="sr-only">
                        Select cohort date
                      </label>
                      <select
                        id="bk-cohort"
                        value={selectedCohortId}
                        onChange={(e) => {
                          const nextId = e.target.value;
                          setSelectedCohortId(nextId);
                          const found = courseCohorts.find((c) => c.id === nextId);
                          if (found) {
                            setDeliveryFormat(
                              found.format === 'Live Online (Zoom)'
                                ? 'Live Online Training (Zoom)'
                                : 'Live Online Training (Microsoft Teams)'
                            );
                            setDelegates((d) => Math.min(d, Math.max(1, found.seatsLeft)));
                          }
                        }}
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900"
                      >
                        {courseCohorts.map((c) => (
                          <option key={c.id} value={c.id}>
                            {c.dateRange} · {c.format} ({c.seatsLeft} seats left)
                          </option>
                        ))}
                        <option value="flexible">Flexible / Next available date (we will confirm)</option>
                      </select>
                    </div>
                  ) : (
                    <div>
                      <label htmlFor="bk-custom-date" className="sr-only">
                        Pick a preferred start date from calendar
                      </label>
                      <input
                        id="bk-custom-date"
                        type="date"
                        required
                        min={todayIso}
                        value={customDate}
                        onChange={(e) => {
                          setCustomDate(e.target.value);
                          if (errors.customDate) setErrors((prev) => ({ ...prev, customDate: '' }));
                        }}
                        aria-invalid={Boolean(errors.customDate)}
                        aria-describedby={errors.customDate ? 'bk-custom-date-error' : 'bk-custom-date-hint'}
                        className={`w-full px-3.5 py-2.5 text-sm bg-white border rounded-lg text-slate-900 ${
                          errors.customDate ? 'border-rose-600' : 'border-slate-300'
                        }`}
                      />
                      {errors.customDate ? (
                        <p
                          id="bk-custom-date-error"
                          role="alert"
                          className="flex items-center gap-1.5 text-xs font-medium text-rose-700 mt-1.5"
                        >
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.customDate}</span>
                        </p>
                      ) : (
                        <p id="bk-custom-date-hint" className="text-xs text-slate-600 mt-1.5">
                          {formattedCustomDate
                            ? `Requested start date: ${formattedCustomDate} (${course.duration} · subject to trainer availability confirmation).`
                            : `Choose your preferred start date for this ${course.duration.toLowerCase()} course. We will confirm trainer availability within 1 business day.`}
                        </p>
                      )}
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
                  <div className="sm:col-span-8">
                    <label htmlFor="bk-format" className="block text-sm font-medium text-slate-800 mb-1.5">
                      Delivery format
                    </label>
                    <select
                      id="bk-format"
                      value={deliveryFormat}
                      onChange={(e) => setDeliveryFormat(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900"
                    >
                      {DELIVERY_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="sm:col-span-4">
                    <label htmlFor="bk-delegates" className="block text-sm font-medium text-slate-800 mb-1.5">
                      Delegates
                    </label>
                    <input
                      id="bk-delegates"
                      type="number"
                      min={1}
                      max={maxDelegates}
                      value={safeDelegates}
                      onChange={(e) => {
                        const val = Number(e.target.value) || 1;
                        setDelegates(Math.min(Math.max(1, val), maxDelegates));
                      }}
                      className="w-full px-3.5 py-2.5 text-sm font-mono tabular-nums bg-white border border-slate-300 rounded-lg text-slate-900"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-slate-200">
                  <div>
                    <label htmlFor="bk-name" className="block text-sm font-medium text-slate-800 mb-1.5">
                      Full name
                    </label>
                    <input
                      id="bk-name"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => {
                        setFullName(e.target.value);
                        if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: '' }));
                      }}
                      placeholder="Claire Bennett"
                      aria-invalid={Boolean(errors.fullName)}
                      aria-describedby={errors.fullName ? 'bk-name-error' : undefined}
                      className={`w-full px-3.5 py-2.5 text-sm bg-white border rounded-lg text-slate-900 placeholder:text-slate-500 ${
                        errors.fullName ? 'border-rose-600' : 'border-slate-300'
                      }`}
                    />
                    {errors.fullName && (
                      <p id="bk-name-error" role="alert" className="flex items-center gap-1.5 text-xs font-medium text-rose-700 mt-1.5">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.fullName}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="bk-email" className="block text-sm font-medium text-slate-800 mb-1.5">
                      Email address
                    </label>
                    <input
                      id="bk-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errors.email) setErrors((prev) => ({ ...prev, email: '' }));
                      }}
                      placeholder="c.bennett@company.co.uk"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'bk-email-error' : undefined}
                      className={`w-full px-3.5 py-2.5 text-sm bg-white border rounded-lg text-slate-900 placeholder:text-slate-500 ${
                        errors.email ? 'border-rose-600' : 'border-slate-300'
                      }`}
                    />
                    {errors.email && (
                      <p id="bk-email-error" role="alert" className="flex items-center gap-1.5 text-xs font-medium text-rose-700 mt-1.5">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="bk-company" className="block text-sm font-medium text-slate-800 mb-1.5">
                      Organisation {!requestInvoice && <span className="text-slate-600 font-normal">(optional)</span>}
                    </label>
                    <input
                      id="bk-company"
                      type="text"
                      required={requestInvoice}
                      value={company}
                      onChange={(e) => {
                        setCompany(e.target.value);
                        if (errors.company) setErrors((prev) => ({ ...prev, company: '' }));
                      }}
                      placeholder="Northern Logistics Ltd"
                      aria-invalid={Boolean(errors.company)}
                      aria-describedby={errors.company ? 'bk-company-error' : undefined}
                      className={`w-full px-3.5 py-2.5 text-sm bg-white border rounded-lg text-slate-900 placeholder:text-slate-500 ${
                        errors.company ? 'border-rose-600' : 'border-slate-300'
                      }`}
                    />
                    {errors.company && (
                      <p id="bk-company-error" role="alert" className="flex items-center gap-1.5 text-xs font-medium text-rose-700 mt-1.5">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.company}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="bk-phone" className="block text-sm font-medium text-slate-800 mb-1.5">
                      Phone <span className="text-slate-600 font-normal">(optional)</span>
                    </label>
                    <input
                      id="bk-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="07700 900123"
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-500"
                    />
                  </div>
                </div>

                {/* Company Invoice / PO details inside Booking Details */}
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-3.5">
                  <label className="flex items-start gap-2.5 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={requestInvoice}
                      onChange={(e) => {
                        const checked = e.target.checked;
                        setRequestInvoice(checked);
                        if (checked && !billingEmail.trim() && email.trim()) {
                          setBillingEmail(email.trim());
                        }
                        if (!checked) {
                          setErrors((prev) => ({ ...prev, company: '', billingEmail: '' }));
                        }
                      }}
                      className="mt-0.5 h-4 w-4 rounded border-slate-300 text-[#0F2942] accent-[#0F2942] cursor-pointer"
                    />
                    <span className="text-sm">
                      <span className="font-semibold text-[#0F2942] flex items-center gap-1.5">
                        <Building2 className="w-4 h-4 text-sky-700 shrink-0" aria-hidden="true" />
                        <span>Include Company Invoice / Purchase Order (PO) details</span>
                      </span>
                      <span className="block text-xs text-slate-600 mt-0.5">
                        Optional — attach a PO number and accounts email to appear on your VAT receipt.
                      </span>
                    </span>
                  </label>

                  {requestInvoice && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-slate-200">
                      <div>
                        <label htmlFor="bk-po" className="block text-sm font-medium text-slate-800 mb-1.5">
                          PO number <span className="text-slate-600 font-normal">(optional)</span>
                        </label>
                        <input
                          id="bk-po"
                          type="text"
                          value={poNumber}
                          onChange={(e) => setPoNumber(e.target.value)}
                          placeholder="PO-48291"
                          className="w-full px-3.5 py-2.5 text-sm font-mono bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-500"
                        />
                      </div>

                      <div>
                        <label htmlFor="bk-billing-email" className="block text-sm font-medium text-slate-800 mb-1.5">
                          Accounts / billing email
                        </label>
                        <input
                          id="bk-billing-email"
                          type="email"
                          required
                          value={billingEmail}
                          onChange={(e) => {
                            setBillingEmail(e.target.value);
                            if (errors.billingEmail) setErrors((prev) => ({ ...prev, billingEmail: '' }));
                          }}
                          placeholder="accounts@company.co.uk"
                          aria-invalid={Boolean(errors.billingEmail)}
                          aria-describedby={errors.billingEmail ? 'bk-billing-email-error' : undefined}
                          className={`w-full px-3.5 py-2.5 text-sm bg-white border rounded-lg text-slate-900 placeholder:text-slate-500 ${
                            errors.billingEmail ? 'border-rose-600' : 'border-slate-300'
                          }`}
                        />
                        {errors.billingEmail && (
                          <p id="bk-billing-email-error" role="alert" className="flex items-center gap-1.5 text-xs font-medium text-rose-700 mt-1.5">
                            <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            <span>{errors.billingEmail}</span>
                          </p>
                        )}
                      </div>
                    </div>
                  )}
                </div>

                {/* Dynamic additional delegates when booking > 1 delegate */}
                {safeDelegates > 1 && (
                  <div className="rounded-xl border border-[#C9DCEF] bg-[#F4F8FD] p-4 space-y-4">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div>
                        <p className="text-sm font-semibold text-[#0F2942] flex items-center gap-1.5">
                          <Users className="w-4 h-4 text-sky-700 shrink-0" aria-hidden="true" />
                          <span>Additional delegates (2–{safeDelegates})</span>
                        </p>
                        <p className="text-xs text-slate-600 mt-0.5">
                          Joining instructions and lab files will be prepared for each attendee.
                        </p>
                      </div>
                      <label className="inline-flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer shrink-0">
                        <input
                          type="checkbox"
                          checked={confirmDelegatesLater}
                          onChange={(e) => {
                            const checked = e.target.checked;
                            setConfirmDelegatesLater(checked);
                            if (checked) {
                              setErrors((prev) => {
                                const cleaned: Record<string, string> = {};
                                Object.entries(prev).forEach(([key, val]) => {
                                  if (!key.startsWith('delegateName_') && !key.startsWith('delegateEmail_')) {
                                    cleaned[key] = val;
                                  }
                                });
                                return cleaned;
                              });
                            }
                          }}
                          className="h-4 w-4 rounded border-slate-300 accent-[#0F2942] cursor-pointer"
                        />
                        <span>Confirm names later</span>
                      </label>
                    </div>

                    {!confirmDelegatesLater && (
                      <div className="space-y-3 pt-2 border-t border-[#C9DCEF]">
                        {Array.from({ length: safeDelegates - 1 }, (_, i) => {
                          const entry = additionalDelegates[i] ?? { name: '', email: '' };
                          const nameErrKey = `delegateName_${i}`;
                          const emailErrKey = `delegateEmail_${i}`;
                          return (
                            <div
                              key={i}
                              className="bg-white border border-slate-200 rounded-lg p-3.5 grid grid-cols-1 sm:grid-cols-2 gap-3"
                            >
                              <div className="sm:col-span-2 text-xs font-bold uppercase tracking-wider text-sky-800">
                                Delegate {i + 2}
                              </div>
                              <div>
                                <label
                                  htmlFor={`bk-del-name-${i}`}
                                  className="block text-xs font-medium text-slate-700 mb-1"
                                >
                                  Full name
                                </label>
                                <input
                                  id={`bk-del-name-${i}`}
                                  type="text"
                                  required
                                  value={entry.name}
                                  onChange={(e) => {
                                    const val = e.target.value;
                                    setAdditionalDelegates((prev) => {
                                      const next = [...prev];
                                      next[i] = { name: val, email: prev[i]?.email ?? '' };
                                      return next;
                                    });
                                    if (errors[nameErrKey]) {
                                      setErrors((prev) => ({ ...prev, [nameErrKey]: '' }));
                                    }
                                  }}
                                  placeholder={`Delegate ${i + 2} full name`}
                                  aria-invalid={Boolean(errors[nameErrKey])}
                                  aria-describedby={errors[nameErrKey] ? `bk-del-name-err-${i}` : undefined}
                                  className={`w-full px-3 py-2 text-sm bg-white border rounded-lg text-slate-900 placeholder:text-slate-500 ${
                                    errors[nameErrKey] ? 'border-rose-600' : 'border-slate-300'
                                  }`}
                                />
                                {errors[nameErrKey] && (
                                  <p
                                    id={`bk-del-name-err-${i}`}
                                    role="alert"
                                    className="flex items-center gap-1.5 text-xs font-medium text-rose-700 mt-1"
                                  >
                                    <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                                    <span>{errors[nameErrKey]}</span>
                                  </p>
                                )}
                              </div>
                              <div>
                                <label
                                  htmlFor={`bk-del-email-${i}`}
                                  className="block text-xs font-medium text-slate-700 mb-1"
                                >
                                  Email address
                                </label>
                                <input
                                  id={`bk-del-email-${i}`}
                                  type="email"
                                  required
                                  value={entry.email}
                                  onChange={(e) => {
                                    const val = e.target.value;
                                    setAdditionalDelegates((prev) => {
                                      const next = [...prev];
                                      next[i] = { name: prev[i]?.name ?? '', email: val };
                                      return next;
                                    });
                                    if (errors[emailErrKey]) {
                                      setErrors((prev) => ({ ...prev, [emailErrKey]: '' }));
                                    }
                                  }}
                                  placeholder="colleague@company.co.uk"
                                  aria-invalid={Boolean(errors[emailErrKey])}
                                  aria-describedby={errors[emailErrKey] ? `bk-del-email-err-${i}` : undefined}
                                  className={`w-full px-3 py-2 text-sm bg-white border rounded-lg text-slate-900 placeholder:text-slate-500 ${
                                    errors[emailErrKey] ? 'border-rose-600' : 'border-slate-300'
                                  }`}
                                />
                                {errors[emailErrKey] && (
                                  <p
                                    id={`bk-del-email-err-${i}`}
                                    role="alert"
                                    className="flex items-center gap-1.5 text-xs font-medium text-rose-700 mt-1"
                                  >
                                    <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                                    <span>{errors[emailErrKey]}</span>
                                  </p>
                                )}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                )}

                <div>
                  <label htmlFor="bk-notes" className="block text-sm font-medium text-slate-800 mb-1.5">
                    Delegate notes or accessibility requirements <span className="text-slate-600 font-normal">(optional)</span>
                  </label>
                  <textarea
                    id="bk-notes"
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Additional delegate names, dietary needs for on-site training, or goals..."
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-500 resize-y"
                  />
                </div>
              </div>

              {/* Order summary sidebar */}
              <div className="lg:col-span-5 flex flex-col justify-between bg-[#F4F8FD] border border-[#C9DCEF] rounded-xl p-5 sm:p-6">
                <div className="space-y-4">
                  <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#0369A1]">Order summary</p>
                  <div>
                    <h3 className="font-display text-lg font-bold text-[#0F2942]">{course.title}</h3>
                    <p className="text-xs text-slate-600 mt-1 flex items-center gap-1.5">
                      <CalendarDays className="w-3.5 h-3.5 text-sky-700 shrink-0" aria-hidden="true" />
                      <span>{cohortLabel}</span>
                    </p>
                    <p className="text-xs text-slate-600 mt-1 flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-sky-700 shrink-0" aria-hidden="true" />
                      <span>{course.duration} · {SESSION_HOURS}</span>
                    </p>
                    <p className="text-xs text-slate-600 mt-1 flex items-center gap-1.5">
                      <Users className="w-3.5 h-3.5 text-sky-700 shrink-0" aria-hidden="true" />
                      <span>{safeDelegates} delegate{safeDelegates === 1 ? '' : 's'}</span>
                    </p>
                  </div>

                  <dl className="pt-4 border-t border-[#C9DCEF] space-y-2 text-sm">
                    <div className="flex justify-between gap-2 text-slate-700">
                      <dt>Course fee ({safeDelegates} × {formatGbp(unitPriceGbp)})</dt>
                      <dd className="font-mono tabular-nums font-medium">{formatGbp(subtotalGbp)}</dd>
                    </div>
                    <div className="flex justify-between gap-2 text-slate-700">
                      <dt>UK VAT (20%)</dt>
                      <dd className="font-mono tabular-nums font-medium">{formatGbp(vatGbp)}</dd>
                    </div>
                    <div className="flex justify-between gap-2 text-[#0F2942] font-bold text-base pt-2 border-t border-[#C9DCEF]">
                      <dt>Total (inc. VAT)</dt>
                      <dd className="font-mono tabular-nums">{formatGbp(totalGbp)}</dd>
                    </div>
                  </dl>

                  <p className="text-xs text-slate-600 leading-relaxed">
                    Need a tailored private workshop for 3+ delegates?{' '}
                    <button
                      type="button"
                      onClick={() => onRequestBespoke(course.id)}
                      className="font-semibold text-sky-800 underline underline-offset-2 hover:text-[#0F2942] cursor-pointer"
                    >
                      Request a bespoke quote
                    </button>
                    .
                  </p>
                </div>

                <div className="mt-6">
                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#0F2942] rounded-lg hover:bg-[#173A5E] transition-colors cursor-pointer shadow-xs"
                  >
                    <span>Continue to Payment</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </form>
          )}

          {step === 'payment' && (
            <form onSubmit={handleCompleteBooking} noValidate className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* Honeypot */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="bk-website">Leave empty</label>
                <input
                  id="bk-website"
                  type="text"
                  name="_gotcha"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                />
              </div>

              <div className="lg:col-span-7 space-y-5">
                <div>
                  <p className="text-sm font-semibold text-[#0F2942] mb-3">Choose a payment method</p>
                  <div className="space-y-3" role="radiogroup" aria-label="Payment method">
                    {/* Option 1: Card */}
                    <button
                      type="button"
                      role="radio"
                      aria-checked={paymentMethod === 'card'}
                      onClick={() => {
                        setPaymentMethod('card');
                        setErrors({});
                      }}
                      className={`w-full text-left p-4 rounded-xl border transition-colors cursor-pointer ${
                        paymentMethod === 'card'
                          ? 'bg-sky-50 border-sky-600 ring-1 ring-sky-600/20'
                          : 'bg-white border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <span className="flex items-center gap-2.5 text-sm font-semibold text-[#0F2942]">
                        <CreditCard className="w-4 h-4 text-sky-700 shrink-0" aria-hidden="true" />
                        <span>Debit or Credit Card</span>
                      </span>
                      <span className="block text-xs text-slate-600 mt-1 pl-6.5">
                        Instant confirmation receipt with your full training schedule.
                      </span>
                    </button>

                    {/* Option 2: BACS */}
                    <button
                      type="button"
                      role="radio"
                      aria-checked={paymentMethod === 'bacs'}
                      onClick={() => {
                        setPaymentMethod('bacs');
                        setErrors({});
                      }}
                      className={`w-full text-left p-4 rounded-xl border transition-colors cursor-pointer ${
                        paymentMethod === 'bacs'
                          ? 'bg-sky-50 border-sky-600 ring-1 ring-sky-600/20'
                          : 'bg-white border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <span className="flex items-center gap-2.5 text-sm font-semibold text-[#0F2942]">
                        <Landmark className="w-4 h-4 text-sky-700 shrink-0" aria-hidden="true" />
                        <span>UK Bank Transfer (BACS / Faster Payments)</span>
                      </span>
                      <span className="block text-xs text-slate-600 mt-1 pl-6.5">
                        Holds your seat provisionally with bank transfer instructions sent to your email.
                      </span>
                    </button>

                    {/* Option 3: PayPal */}
                    <button
                      type="button"
                      role="radio"
                      aria-checked={paymentMethod === 'paypal'}
                      onClick={() => {
                        setPaymentMethod('paypal');
                        setErrors({});
                      }}
                      className={`w-full text-left p-4 rounded-xl border transition-colors cursor-pointer ${
                        paymentMethod === 'paypal'
                          ? 'bg-sky-50 border-sky-600 ring-1 ring-sky-600/20'
                          : 'bg-white border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <span className="flex items-center gap-2.5 text-sm font-semibold text-[#0F2942]">
                        <Wallet className="w-4 h-4 text-sky-700 shrink-0" aria-hidden="true" />
                        <span>PayPal</span>
                      </span>
                      <span className="block text-xs text-slate-600 mt-1 pl-6.5">
                        Fast checkout using your PayPal balance, bank account, or linked card.
                      </span>
                    </button>
                  </div>
                </div>

                {/* Method-specific payment area */}
                {paymentMethod === 'card' && (
                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 space-y-4">
                    {stripeCheckoutUrl ? (
                      <div className="space-y-3">
                        {isStripeTestLink && (
                          <div className="flex items-start gap-2 text-xs text-amber-900 bg-amber-50 border border-amber-300 rounded-lg p-3 leading-relaxed">
                            <ShieldCheck className="w-4 h-4 text-amber-800 shrink-0 mt-0.5" aria-hidden="true" />
                            <span>
                              <strong>Stripe Test Mode:</strong> No real money will be charged. Pay with Stripe&apos;s test card <span className="font-mono font-semibold">4242 4242 4242 4242</span> (any future expiry date and any 3-digit CVC).
                            </span>
                          </div>
                        )}
                        <p className="text-sm text-slate-700 leading-relaxed">
                          Card payments are processed securely by Stripe in a new tab. Complete your payment there, then return here and tick the box below to unlock your booking receipt and full training schedule.
                        </p>
                        <div className="space-y-3">
                          <a
                            href={(() => {
                              try {
                                const url = new URL(stripeCheckoutUrl);
                                if (email.trim()) url.searchParams.set('prefilled_email', email.trim());
                                return url.toString();
                              } catch {
                                return stripeCheckoutUrl;
                              }
                            })()}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={savePendingStripeBooking}
                            className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#0F2942] rounded-lg hover:bg-[#173A5E] transition-colors"
                          >
                            <Lock className="w-4 h-4" aria-hidden="true" />
                            <span>{openedStripe ? 'Re-open Stripe Checkout' : 'Open Secure Stripe Checkout'}</span>
                            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                          </a>
                          <label className="flex items-start gap-2.5 text-xs font-medium text-slate-800 cursor-pointer pt-1">
                            <input
                              type="checkbox"
                              checked={stripePaymentConfirmed}
                              onChange={(e) => {
                                setStripePaymentConfirmed(e.target.checked);
                                if (errors.stripePayment) {
                                  setErrors((prev) => ({ ...prev, stripePayment: '' }));
                                }
                              }}
                              className="mt-0.5 h-4 w-4 rounded border-slate-300 accent-[#0F2942] cursor-pointer"
                            />
                            <span>I have completed my payment in Stripe</span>
                          </label>
                          {errors.stripePayment && (
                            <p role="alert" className="flex items-center gap-1.5 text-xs font-medium text-rose-700">
                              <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                              <span>{errors.stripePayment}</span>
                            </p>
                          )}
                        </div>
                      </div>
                    ) : (
                      <div className="flex items-start gap-2.5 text-xs text-slate-700 bg-white border border-sky-200 rounded-lg p-3.5 leading-relaxed">
                        <ShieldCheck className="w-4 h-4 text-sky-700 shrink-0 mt-0.5" aria-hidden="true" />
                        <span>
                          <strong>Preview mode:</strong> Live card processing isn&apos;t connected yet, so no real card details are requested, charged, or stored here. Enter the cardholder name below to preview the instant payment receipt and full training schedule.
                        </span>
                      </div>
                    )}

                    <div>
                      <label htmlFor="bk-cardholder" className="block text-sm font-medium text-slate-800 mb-1.5">
                        Name on card
                      </label>
                      <input
                        id="bk-cardholder"
                        type="text"
                        required
                        value={cardholderName}
                        onChange={(e) => {
                          setCardholderName(e.target.value);
                          if (errors.cardholderName) setErrors((prev) => ({ ...prev, cardholderName: '' }));
                        }}
                        placeholder="Claire Bennett"
                        aria-invalid={Boolean(errors.cardholderName)}
                        aria-describedby={errors.cardholderName ? 'bk-cardholder-error' : undefined}
                        className={`w-full px-3.5 py-2.5 text-sm bg-white border rounded-lg text-slate-900 placeholder:text-slate-500 ${
                          errors.cardholderName ? 'border-rose-600' : 'border-slate-300'
                        }`}
                      />
                      {errors.cardholderName && (
                        <p id="bk-cardholder-error" role="alert" className="flex items-center gap-1.5 text-xs font-medium text-rose-700 mt-1.5">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.cardholderName}</span>
                        </p>
                      )}
                    </div>
                  </div>
                )}

                {paymentMethod === 'bacs' && (
                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 space-y-2.5 text-sm text-slate-700">
                    <p className="font-semibold text-[#0F2942]">How UK Bank Transfer works</p>
                    <p className="leading-relaxed">
                      Confirming this booking reserves your seat provisionally for 7 days and generates a full receipt with your unique payment reference. We&apos;ll send Datics Consulting Ltd&apos;s sort code and account details directly to <strong>{email}</strong> from <strong>{RECIPIENT_EMAIL}</strong>.
                    </p>
                  </div>
                )}

                {paymentMethod === 'paypal' && (
                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 space-y-2.5 text-sm text-slate-700">
                    <div className="flex items-start gap-2.5 text-xs text-slate-700 bg-white border border-sky-200 rounded-lg p-3.5 leading-relaxed">
                      <ShieldCheck className="w-4 h-4 text-sky-700 shrink-0 mt-0.5" aria-hidden="true" />
                      <span>
                        <strong>Preview mode:</strong> Live PayPal checkout isn&apos;t connected yet, so no PayPal account will be charged. Click confirm below to preview your receipt and full training schedule.
                      </span>
                    </div>
                  </div>
                )}

                <div>
                  <button
                    type="button"
                    onClick={() => {
                      setErrors({});
                      setStep('details');
                    }}
                    disabled={isProcessing}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-700 hover:text-[#0F2942] transition-colors cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                    <span>Back to booking details</span>
                  </button>
                </div>
              </div>

              {/* Payment summary sidebar */}
              <div className="lg:col-span-5 flex flex-col justify-between bg-[#F4F8FD] border border-[#C9DCEF] rounded-xl p-5 sm:p-6">
                <div className="space-y-4">
                  <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#0369A1]">Payment summary</p>
                  <div className="text-sm space-y-1">
                    <p className="font-bold text-[#0F2942]">{course.title}</p>
                    <p className="text-xs text-slate-600">{cohortLabel}</p>
                    <p className="text-xs text-slate-600">{deliveryFormat}</p>
                    <p className="text-xs text-slate-600">
                      Booked by <span className="font-medium text-slate-800">{fullName}</span> ({email})
                    </p>
                    {requestInvoice && (
                      <p className="text-xs text-sky-900 pt-1">
                        Invoice / PO attached{poNumber.trim() ? ` · ${poNumber.trim()}` : ''} ({billingEmail.trim() || email.trim()})
                      </p>
                    )}
                  </div>

                  <dl className="pt-4 border-t border-[#C9DCEF] space-y-2 text-sm">
                    <div className="flex justify-between gap-2 text-slate-700">
                      <dt>Subtotal ({safeDelegates} delegate{safeDelegates === 1 ? '' : 's'})</dt>
                      <dd className="font-mono tabular-nums font-medium">{formatGbp(subtotalGbp)}</dd>
                    </div>
                    <div className="flex justify-between gap-2 text-slate-700">
                      <dt>UK VAT (20%)</dt>
                      <dd className="font-mono tabular-nums font-medium">{formatGbp(vatGbp)}</dd>
                    </div>
                    <div className="flex justify-between gap-2 text-[#0F2942] font-bold text-base pt-2 border-t border-[#C9DCEF]">
                      <dt>Total due (inc. VAT)</dt>
                      <dd className="font-mono tabular-nums">{formatGbp(totalGbp)}</dd>
                    </div>
                  </dl>
                </div>

                <div className="mt-6 space-y-2.5">
                  {paymentMethod === 'card' && stripeCheckoutUrl && !openedStripe && !stripePaymentConfirmed ? (
                    <a
                      href={(() => {
                        try {
                          const url = new URL(stripeCheckoutUrl);
                          if (email.trim()) url.searchParams.set('prefilled_email', email.trim());
                          return url.toString();
                        } catch {
                          return stripeCheckoutUrl;
                        }
                      })()}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={savePendingStripeBooking}
                      className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#0F2942] rounded-lg hover:bg-[#173A5E] transition-colors cursor-pointer shadow-xs"
                    >
                      <Lock className="w-4 h-4" aria-hidden="true" />
                      <span>Open Secure Stripe Checkout ({formatGbp(totalGbp)})</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  ) : (
                    <button
                      type="submit"
                      disabled={isProcessing || (paymentMethod === 'card' && Boolean(stripeCheckoutUrl) && !stripePaymentConfirmed)}
                      className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#0F2942] rounded-lg hover:bg-[#173A5E] disabled:bg-slate-400 disabled:cursor-not-allowed transition-colors cursor-pointer shadow-xs"
                    >
                      {isProcessing ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                          <span>Confirming booking…</span>
                        </>
                      ) : paymentMethod === 'card' ? (
                        <>
                          <Lock className="w-4 h-4" aria-hidden="true" />
                          <span>
                            {stripeCheckoutUrl
                              ? stripePaymentConfirmed
                                ? `Confirm Booking & Get Receipt (${formatGbp(totalGbp)})`
                                : 'Complete Stripe Payment First'
                              : `Complete Demo Payment (${formatGbp(totalGbp)})`}
                          </span>
                        </>
                      ) : paymentMethod === 'bacs' ? (
                        <span>Confirm Seat &amp; Get Transfer Receipt</span>
                      ) : (
                        <span>Complete Demo PayPal Payment ({formatGbp(totalGbp)})</span>
                      )}
                    </button>
                  )}
                  {paymentMethod === 'card' && stripeCheckoutUrl && openedStripe && !stripePaymentConfirmed && (
                    <p className="text-[11px] text-center text-amber-900 font-medium">
                      Finish paying in Stripe, then tick &ldquo;I have completed my payment in Stripe&rdquo; to unlock your receipt.
                    </p>
                  )}
                  <p className="text-[11px] text-center text-slate-600 flex items-center justify-center gap-1.5">
                    <FileText className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>Includes printable receipt &amp; full training schedule</span>
                  </p>
                </div>
              </div>
            </form>
          )}

          {step === 'receipt' && receipt && (
            <div className="space-y-8" aria-live="polite">
              {/* Success header */}
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-6 border-b border-slate-200">
                <div className="flex items-start gap-3.5">
                  <CheckCircle2 className="w-7 h-7 text-emerald-700 mt-0.5 shrink-0" aria-hidden="true" />
                  <div>
                    <span
                      className={`inline-flex items-center px-2.5 py-1 text-xs font-semibold rounded-md border mb-2 ${badgeStyles[receipt.paymentBadgeTone]}`}
                    >
                      {receipt.paymentStatusLabel}
                    </span>
                    <h3 className="font-display text-2xl font-bold text-[#0F2942]">
                      Thank you, {receipt.fullName}
                    </h3>
                    <p className="text-sm text-slate-600 mt-1">
                      Receipt reference <span className="font-mono font-semibold text-sky-800">{receipt.reference}</span> · Issued {receipt.issuedAt}
                    </p>
                    {receipt.notifiedViaFormspree ? (
                      <p className="text-xs text-emerald-800 font-medium mt-1.5">
                        A copy of your booking has been sent to {RECIPIENT_EMAIL}.
                      </p>
                    ) : (
                      <p className="text-xs text-slate-600 mt-1.5">
                        Saved on this device. Use <strong>Print / Save PDF</strong>, <strong>Download Receipt</strong>, or email a copy to {RECIPIENT_EMAIL} below.
                      </p>
                    )}
                  </div>
                </div>

                <div className="text-left sm:text-right shrink-0">
                  <p className="text-xs font-semibold text-slate-600">Total (inc. VAT)</p>
                  <p className="font-mono text-2xl font-bold text-[#0F2942] tabular-nums">
                    {formatGbp(receipt.totalGbp)}
                  </p>
                </div>
              </div>

              {/* Payment & Delegate summary */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-3">
                  <h4 className="text-xs font-bold uppercase tracking-[0.12em] text-[#0369A1]">
                    Booking &amp; delegate details
                  </h4>
                  <dl className="space-y-2 text-sm">
                    <div className="flex justify-between gap-4">
                      <dt className="text-slate-600">Name</dt>
                      <dd className="font-medium text-slate-900 text-right">{receipt.fullName}</dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-slate-600">Email</dt>
                      <dd className="font-medium text-slate-900 text-right break-all">{receipt.email}</dd>
                    </div>
                    {receipt.phone && (
                      <div className="flex justify-between gap-4">
                        <dt className="text-slate-600">Phone</dt>
                        <dd className="font-mono text-slate-900 text-right">{receipt.phone}</dd>
                      </div>
                    )}
                    {receipt.company && (
                      <div className="flex justify-between gap-4">
                        <dt className="text-slate-600">Organisation</dt>
                        <dd className="font-medium text-slate-900 text-right">{receipt.company}</dd>
                      </div>
                    )}
                    <div className="flex justify-between gap-4">
                      <dt className="text-slate-600">Cohort date</dt>
                      <dd className="font-medium text-slate-900 text-right">{receipt.cohortDate}</dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-slate-600">Format</dt>
                      <dd className="font-medium text-slate-900 text-right">{receipt.format}</dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-slate-600">Session hours</dt>
                      <dd className="font-medium text-slate-900 text-right">{receipt.sessionHours}</dd>
                    </div>
                  </dl>
                </div>

                <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-3">
                  <h4 className="text-xs font-bold uppercase tracking-[0.12em] text-[#0369A1]">
                    Payment receipt
                  </h4>
                  <dl className="space-y-2 text-sm">
                    <div className="flex justify-between gap-4">
                      <dt className="text-slate-600">Payment method</dt>
                      <dd className="font-medium text-slate-900 text-right">{receipt.paymentMethodLabel}</dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-slate-600">
                        {receipt.courseTitle} ({receipt.delegates} × {formatGbp(receipt.unitPriceGbp)})
                      </dt>
                      <dd className="font-mono tabular-nums font-medium text-slate-900 shrink-0">
                        {formatGbp(receipt.subtotalGbp)}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-slate-600">UK VAT (20%)</dt>
                      <dd className="font-mono tabular-nums font-medium text-slate-900">
                        {formatGbp(receipt.vatGbp)}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-4 pt-2.5 border-t border-slate-300 font-bold text-[#0F2942] text-base">
                      <dt>Total (inc. VAT)</dt>
                      <dd className="font-mono tabular-nums">{formatGbp(receipt.totalGbp)}</dd>
                    </div>
                  </dl>
                  {receipt.paymentMethod === 'bacs' && (
                    <p className="text-xs text-slate-600 pt-2 border-t border-slate-200 leading-relaxed">
                      Please quote reference <span className="font-mono font-semibold text-slate-900">{receipt.reference}</span> when making your transfer. Bank account details will be emailed to you from <strong>{RECIPIENT_EMAIL}</strong>.
                    </p>
                  )}
                  {receipt.poNumber && (
                    <p className="text-xs text-slate-600 pt-2 border-t border-slate-200 leading-relaxed">
                      Invoice / PO reference <span className="font-mono font-semibold text-slate-900">{receipt.poNumber}</span> · Billing copy for <strong>{receipt.billingEmail}</strong>.
                    </p>
                  )}
                </div>
              </div>

              {/* Delegate roster when > 1 delegate */}
              {receipt.delegates > 1 && (
                <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-3">
                  <h4 className="text-xs font-bold uppercase tracking-[0.12em] text-[#0369A1]">
                    Registered delegates ({receipt.delegates})
                  </h4>
                  <ul className="divide-y divide-slate-200 text-sm">
                    <li className="py-2 flex flex-wrap items-center justify-between gap-2">
                      <span className="font-medium text-slate-900">1. {receipt.fullName} (Lead / Buyer)</span>
                      <span className="text-slate-600 break-all">{receipt.email}</span>
                    </li>
                    {receipt.delegatesConfirmedLater ? (
                      <li className="py-2 text-slate-600 italic">
                        Remaining {receipt.delegates - 1} delegate{receipt.delegates - 1 === 1 ? '' : 's'} to be confirmed before the course start date.
                      </li>
                    ) : (
                      receipt.additionalDelegates.map((d, idx) => (
                        <li key={idx} className="py-2 flex flex-wrap items-center justify-between gap-2">
                          <span className="font-medium text-slate-900">{idx + 2}. {d.name}</span>
                          <span className="text-slate-600 break-all">{d.email}</span>
                        </li>
                      ))
                    )}
                  </ul>
                </div>
              )}

              {/* Full training schedule */}
              <div className="border border-[#C9DCEF] rounded-xl overflow-hidden">
                <div className="bg-[#EBF3FB] px-5 py-3.5 border-b border-[#C9DCEF] flex flex-wrap items-center justify-between gap-2">
                  <h4 className="font-display text-base font-bold text-[#0F2942]">
                    Full Training Schedule — {receipt.courseTitle}
                  </h4>
                  <span className="text-xs font-semibold text-sky-900">
                    {receipt.duration} · {receipt.sessionHours}
                  </span>
                </div>

                <div className="divide-y divide-slate-200 bg-white">
                  {course.syllabus.map((day) => (
                    <div key={day.day} className="p-5">
                      <p className="text-xs font-bold uppercase tracking-wider text-sky-800">{day.day}</p>
                      <h5 className="font-display text-base font-bold text-[#0F2942] mt-0.5 mb-2.5">
                        {day.title}
                      </h5>
                      <ul className="space-y-1.5">
                        {day.topics.map((topic) => (
                          <li key={topic} className="flex items-start gap-2.5 text-sm text-slate-700 leading-relaxed">
                            <span className="w-1.5 h-1.5 rounded-full bg-sky-600 mt-2 shrink-0" aria-hidden="true" />
                            <span>{topic}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>

                <div className="bg-slate-50 border-t border-slate-200 px-5 py-4 space-y-2">
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-700">
                    Included with your booking
                  </p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                    {course.includedAssets.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-xs text-slate-700">
                        <Check className="w-3.5 h-3.5 text-sky-700 mt-0.5 shrink-0" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="text-xs text-slate-600 pt-2 border-t border-slate-200">
                    <strong>Prerequisites:</strong> {course.prerequisites}
                  </p>
                </div>
              </div>

              {receipt.notes && (
                <div className="text-sm text-slate-700 bg-slate-50 border border-slate-200 rounded-lg p-4">
                  <strong className="text-[#0F2942]">Delegate notes:</strong> {receipt.notes}
                </div>
              )}

              {/* Actions */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-200 print:hidden">
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={handlePrint}
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#0F2942] rounded-lg hover:bg-[#173A5E] transition-colors cursor-pointer"
                  >
                    <Printer className="w-4 h-4" aria-hidden="true" />
                    <span>Print / Save PDF</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleDownloadReceipt}
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#0F2942] bg-white border border-slate-300 rounded-lg hover:border-sky-600 hover:bg-sky-50 transition-colors cursor-pointer"
                  >
                    <Download className="w-4 h-4" aria-hidden="true" />
                    <span>Download Receipt</span>
                  </button>
                  <a
                    href={buildBookingMailtoUrl(receipt)}
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-slate-700 bg-white border border-slate-300 rounded-lg hover:border-sky-600 hover:text-[#0F2942] transition-colors"
                  >
                    <Mail className="w-4 h-4" aria-hidden="true" />
                    <span>Email Copy</span>
                  </a>
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2.5 text-sm font-semibold text-sky-800 hover:text-[#0F2942] transition-colors cursor-pointer"
                >
                  Done
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
