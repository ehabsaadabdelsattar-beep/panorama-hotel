import { useMemo, useState, type ReactNode } from "react";
import {
  BedDouble,
  Home,
  Calendar,
  User,
  CreditCard,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  MessageCircle,
  Mail,
  Phone,
  ShieldCheck,
  Users,
  Baby,
  AlertCircle,
} from "lucide-react";
import {
  accommodationsByCategory,
  getAccommodation,
  type Accommodation,
  type AccommodationCategory,
} from "@/lib/accommodations";
import { calculateNights, todayIso } from "@/lib/booking-utils";
import {
  buildBookingWhatsAppMessage,
  CONTACT_EMAIL,
  type PaymentMethodId,
  WHATSAPP_DISPLAY,
  WHATSAPP_NUMBER,
  whatsappLink,
} from "@/lib/whatsapp";
import { Checkbox } from "@/components/ui/checkbox";
import { cn } from "@/lib/utils";

const STEPS = [
  { id: 1, label: "نوع الإقامة", icon: Home },
  { id: 2, label: "اختيار الوحدة", icon: BedDouble },
  { id: 3, label: "التواريخ", icon: Calendar },
  { id: 4, label: "بياناتك", icon: User },
  { id: 5, label: "الدفع", icon: CreditCard },
  { id: 6, label: "التأكيد", icon: CheckCircle2 },
] as const;

const PAYMENT_OPTIONS: {
  id: PaymentMethodId;
  title: string;
  desc: string;
}[] = [
  {
    id: "pay_at_hotel",
    title: "الدفع عند الوصول",
    desc: "تدفع كامل المبلغ في الاستقبال عند الوصول",
  },
  {
    id: "bank_transfer",
    title: "تحويل بنكي",
    desc: "نرسل لك بيانات الحساب عبر واتساب بعد التأكيد",
  },
  {
    id: "vodafone_cash",
    title: "فودافون كاش",
    desc: "دفع أو عربون عبر فودافون كاش",
  },
  {
    id: "instapay",
    title: "إنستاباي",
    desc: "تحويل فوري عبر إنستاباي",
  },
  {
    id: "deposit",
    title: "عربون لحجز مؤكد",
    desc: "دفع جزء لتثبيت الحجز — التفاصيل عبر واتساب",
  },
];

export interface BookingWizardProps {
  initialCategory?: AccommodationCategory;
  initialUnitId?: string;
}

export function BookingWizard({
  initialCategory,
  initialUnitId,
}: BookingWizardProps) {
  const initialUnit = initialUnitId
    ? getAccommodation(initialUnitId)
    : undefined;
  const [step, setStep] = useState(() => {
    if (initialUnit) return 3;
    if (initialCategory) return 2;
    return 1;
  });
  const [category, setCategory] = useState<AccommodationCategory | null>(
    () => initialUnit?.category ?? initialCategory ?? null,
  );
  const [unitId, setUnitId] = useState<string | null>(
    () => initialUnit?.id ?? null,
  );
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [adults, setAdults] = useState("2");
  const [children, setChildren] = useState("0");
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [nationality, setNationality] = useState("");
  const [specialRequests, setSpecialRequests] = useState("");
  const [paymentMethod, setPaymentMethod] =
    useState<PaymentMethodId>("pay_at_hotel");
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [errors, setErrors] = useState<string[]>([]);

  const unit = unitId ? getAccommodation(unitId) : undefined;
  const nights = calculateNights(checkIn, checkOut);
  const estimatedTotal = unit ? nights * unit.pricePerNight : 0;
  const minCheckout = checkIn || todayIso();

  const categoryLabel =
    category === "room" ? "غرفة فندقية" : category === "chalet" ? "شاليه" : "";

  const whatsappMessage = useMemo(() => {
    if (!unit || !category) return "";
    return buildBookingWhatsAppMessage({
      categoryLabel,
      unitNameAr: unit.nameAr,
      unitNameEn: unit.nameEn,
      checkIn,
      checkOut,
      nights,
      adults: Number(adults),
      children: Number(children),
      fullName,
      phone,
      email,
      nationality,
      specialRequests,
      paymentMethod,
      estimatedTotal,
      currency: "USD",
    });
  }, [
    unit,
    category,
    categoryLabel,
    checkIn,
    checkOut,
    nights,
    adults,
    children,
    fullName,
    phone,
    email,
    nationality,
    specialRequests,
    paymentMethod,
    estimatedTotal,
  ]);

  function validateCurrentStep(): string[] {
    const errs: string[] = [];
    if (step === 1 && !category) errs.push("اختر نوع الإقامة (غرفة أو شاليه).");
    if (step === 2 && !unitId) errs.push("اختر الغرفة أو الشاليه.");
    if (step === 3) {
      if (!checkIn) errs.push("حدد تاريخ الوصول.");
      if (!checkOut) errs.push("حدد تاريخ المغادرة.");
      if (checkIn && checkOut && nights <= 0)
        errs.push("تاريخ المغادرة يجب أن يكون بعد الوصول.");
      if (unit) {
        if (Number(adults) > unit.maxGuests)
          errs.push(`الحد الأقصى للبالغين في هذه الوحدة: ${unit.maxGuests}.`);
        if (Number(children) > unit.maxChildren)
          errs.push(`الحد الأقصى للأطفال: ${unit.maxChildren}.`);
      }
    }
    if (step === 4) {
      if (!fullName.trim()) errs.push("الاسم الكامل مطلوب.");
      if (!phone.trim()) errs.push("رقم الهاتف مطلوب.");
      if (phone.trim().length < 10) errs.push("أدخل رقم هاتف صحيح.");
    }
    if (step === 5 && !paymentMethod) errs.push("اختر طريقة الدفع.");
    if (step === 6 && !acceptedTerms)
      errs.push("يجب الموافقة على الشروط قبل إرسال الحجز.");
    return errs;
  }

  function goNext() {
    const errs = validateCurrentStep();
    setErrors(errs);
    if (errs.length) return;
    setStep((s) => Math.min(s + 1, 6));
  }

  function goBack() {
    setErrors([]);
    setStep((s) => Math.max(s - 1, 1));
  }

  function selectCategory(cat: AccommodationCategory) {
    setCategory(cat);
    setUnitId(null);
    setErrors([]);
  }

  function selectUnit(id: string) {
    setUnitId(id);
    setErrors([]);
  }

  return (
    <div className="mx-auto max-w-5xl">
      {/* Progress */}
      <nav aria-label="خطوات الحجز" className="mb-10 overflow-x-auto pb-2">
        <ol className="flex min-w-max gap-2 md:gap-3">
          {STEPS.map(({ id, label, icon: Icon }) => {
            const active = step === id;
            const done = step > id;
            return (
              <li
                key={id}
                className={cn(
                  "flex flex-1 min-w-[88px] flex-col items-center gap-2 rounded-2xl border px-2 py-3 text-center transition md:min-w-0 md:px-3",
                  active && "border-gold bg-gold/10",
                  done && "border-gold/40 bg-secondary/60",
                  !active && !done && "border-border bg-card/50",
                )}
              >
                <span
                  className={cn(
                    "flex h-9 w-9 items-center justify-center rounded-full text-xs font-semibold",
                    active || done
                      ? "bg-gradient-gold text-[oklch(0.18_0.04_240)]"
                      : "bg-muted text-muted-foreground",
                  )}
                >
                  {done ? (
                    <CheckCircle2 className="size-4" />
                  ) : (
                    <Icon className="size-4" />
                  )}
                </span>
                <span className="text-[10px] font-medium leading-tight md:text-[11px]">
                  {label}
                </span>
              </li>
            );
          })}
        </ol>
      </nav>

      {errors.length > 0 && (
        <div
          role="alert"
          className="mb-6 flex gap-3 rounded-2xl border border-destructive/30 bg-destructive/5 p-4 text-sm text-destructive"
        >
          <AlertCircle className="mt-0.5 size-5 shrink-0" />
          <ul className="list-inside list-disc space-y-1">
            {errors.map((e) => (
              <li key={e}>{e}</li>
            ))}
          </ul>
        </div>
      )}

      <div className="rounded-3xl bg-card p-6 shadow-luxe md:p-10">
        {step === 1 && (
          <StepCategory
            selected={category}
            onSelect={(cat) => {
              selectCategory(cat);
              setStep(2);
            }}
          />
        )}

        {step === 2 && category && (
          <StepUnits
            category={category}
            selectedId={unitId}
            onSelect={(id) => {
              selectUnit(id);
              setStep(3);
            }}
          />
        )}

        {step === 3 && unit && (
          <StepDates
            unit={unit}
            checkIn={checkIn}
            checkOut={checkOut}
            adults={adults}
            children={children}
            nights={nights}
            estimatedTotal={estimatedTotal}
            minCheckout={minCheckout}
            onCheckIn={setCheckIn}
            onCheckOut={setCheckOut}
            onAdults={setAdults}
            onChildren={setChildren}
          />
        )}

        {step === 4 && (
          <StepGuest
            fullName={fullName}
            phone={phone}
            email={email}
            nationality={nationality}
            specialRequests={specialRequests}
            onFullName={setFullName}
            onPhone={setPhone}
            onEmail={setEmail}
            onNationality={setNationality}
            onSpecialRequests={setSpecialRequests}
          />
        )}

        {step === 5 && (
          <StepPayment selected={paymentMethod} onSelect={setPaymentMethod} />
        )}

        {step === 6 && unit && category && (
          <StepConfirm
            unit={unit}
            categoryLabel={categoryLabel}
            checkIn={checkIn}
            checkOut={checkOut}
            nights={nights}
            adults={adults}
            children={children}
            fullName={fullName}
            phone={phone}
            email={email}
            paymentMethod={paymentMethod}
            estimatedTotal={estimatedTotal}
            acceptedTerms={acceptedTerms}
            onAcceptedTerms={setAcceptedTerms}
            whatsappMessage={whatsappMessage}
          />
        )}

        {/* Navigation */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-8">
          <button
            type="button"
            onClick={goBack}
            disabled={step === 1}
            className="inline-flex items-center gap-2 rounded-full border border-input px-5 py-2.5 text-xs font-medium uppercase tracking-[0.18em] text-foreground transition hover:bg-secondary disabled:pointer-events-none disabled:opacity-40"
          >
            <ChevronRight className="size-4" />
            السابق
          </button>

          {step < 6 ? (
            <button
              type="button"
              onClick={goNext}
              className="inline-flex items-center gap-2 rounded-full bg-gradient-gold px-7 py-3 text-xs font-medium uppercase tracking-[0.2em] text-[oklch(0.18_0.04_240)] transition hover:opacity-90"
            >
              التالي
              <ChevronLeft className="size-4" />
            </button>
          ) : null}
        </div>
      </div>

      {/* Sidebar contact strip */}
      <aside className="mt-8 grid gap-4 rounded-3xl border border-border bg-secondary/40 p-6 md:grid-cols-3">
        <ContactChip
          icon={MessageCircle}
          title="واتساب الحجز"
          value={WHATSAPP_DISPLAY}
          href={whatsappLink("مرحباً، لدي استفسار عن الحجز.")}
        />
        <ContactChip
          icon={Phone}
          title="اتصال"
          value={WHATSAPP_DISPLAY}
          href={`tel:+${WHATSAPP_NUMBER}`}
        />
        <ContactChip
          icon={Mail}
          title="بريد الحجوزات"
          value={CONTACT_EMAIL}
          href={`mailto:${CONTACT_EMAIL}`}
        />
      </aside>
    </div>
  );
}

function StepCategory({
  selected,
  onSelect,
}: {
  selected: AccommodationCategory | null;
  onSelect: (cat: AccommodationCategory) => void;
}) {
  return (
    <div>
      <h2 className="font-display text-3xl">ما نوع إقامتك؟</h2>
      <p className="mt-2 text-muted-foreground">
        اختر غرفة فندقية أو شاليه خاص — كل الخيارات تُدار عبر فريق الحجز على
        واتساب.
      </p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {(
          [
            {
              id: "room" as const,
              title: "غرف وفنادق",
              desc: "غرف ديلوكس وأجنحة بإطلالة بحر أو مسبح",
              icon: BedDouble,
            },
            {
              id: "chalet" as const,
              title: "شاليهات",
              desc: "شاليهات عائلية على الشاطئ أو الحديقة",
              icon: Home,
            },
          ] as const
        ).map(({ id, title, desc, icon: Icon }) => (
          <button
            key={id}
            type="button"
            onClick={() => onSelect(id)}
            className={cn(
              "rounded-3xl border p-8 text-right transition hover:shadow-luxe",
              selected === id
                ? "border-gold bg-gold/5 ring-2 ring-gold/30"
                : "border-border bg-background hover:border-gold/50",
            )}
          >
            <Icon className="size-10 text-gold" />
            <h3 className="mt-4 font-display text-2xl">{title}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{desc}</p>
          </button>
        ))}
      </div>
    </div>
  );
}

function StepUnits({
  category,
  selectedId,
  onSelect,
}: {
  category: AccommodationCategory;
  selectedId: string | null;
  onSelect: (id: string) => void;
}) {
  const units = accommodationsByCategory(category);
  return (
    <div>
      <h2 className="font-display text-3xl">
        {category === "room" ? "اختر الغرفة" : "اختر الشاليه"}
      </h2>
      <p className="mt-2 text-muted-foreground">
        الأسعار تقريبية لليلة — السعر النهائي يُؤكد على واتساب.
      </p>
      <div className="mt-8 grid gap-4">
        {units.map((u) => (
          <button
            key={u.id}
            type="button"
            onClick={() => onSelect(u.id)}
            className={cn(
              "grid overflow-hidden rounded-2xl border text-right transition hover:shadow-soft sm:grid-cols-[200px_1fr]",
              selectedId === u.id
                ? "border-gold ring-2 ring-gold/30"
                : "border-border",
            )}
          >
            <img
              src={u.image}
              alt={u.nameAr}
              className="h-44 w-full object-cover sm:h-full"
            />
            <div className="p-5">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <h3 className="font-display text-xl">{u.nameAr}</h3>
                <span className="text-sm font-medium text-gold">
                  من ${u.pricePerNight} / ليلة
                </span>
              </div>
              <p className="mt-2 text-sm text-muted-foreground">
                {u.descriptionAr}
              </p>
              <p className="mt-3 text-xs text-muted-foreground">
                {u.size} · {u.bed} · حتى {u.maxGuests} بالغين
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {u.highlights.map((h) => (
                  <span
                    key={h}
                    className="rounded-full bg-secondary px-2.5 py-1 text-[10px]"
                  >
                    {h}
                  </span>
                ))}
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

function StepDates({
  unit,
  checkIn,
  checkOut,
  adults,
  children,
  nights,
  estimatedTotal,
  minCheckout,
  onCheckIn,
  onCheckOut,
  onAdults,
  onChildren,
}: {
  unit: Accommodation;
  checkIn: string;
  checkOut: string;
  adults: string;
  children: string;
  nights: number;
  estimatedTotal: number;
  minCheckout: string;
  onCheckIn: (v: string) => void;
  onCheckOut: (v: string) => void;
  onAdults: (v: string) => void;
  onChildren: (v: string) => void;
}) {
  const adultOptions = Array.from({ length: unit.maxGuests }, (_, i) =>
    String(i + 1),
  );
  const childOptions = Array.from({ length: unit.maxChildren + 1 }, (_, i) =>
    String(i),
  );

  return (
    <div>
      <h2 className="font-display text-3xl">التواريخ وعدد الضيوف</h2>
      <p className="mt-2 text-muted-foreground">
        {unit.nameAr} — تحقق من السعة قبل المتابعة.
      </p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        <FormField label="تاريخ الوصول">
          <input
            type="date"
            min={todayIso()}
            value={checkIn}
            onChange={(e) => onCheckIn(e.target.value)}
            className={inputClass}
          />
        </FormField>
        <FormField label="تاريخ المغادرة">
          <input
            type="date"
            min={minCheckout}
            value={checkOut}
            onChange={(e) => onCheckOut(e.target.value)}
            className={inputClass}
          />
        </FormField>
        <FormField label="عدد البالغين">
          <select
            value={adults}
            onChange={(e) => onAdults(e.target.value)}
            className={inputClass}
          >
            {adultOptions.map((n) => (
              <option key={n} value={n}>
                {n}
              </option>
            ))}
          </select>
        </FormField>
        <FormField label="عدد الأطفال">
          <select
            value={children}
            onChange={(e) => onChildren(e.target.value)}
            className={inputClass}
          >
            {childOptions.map((n) => (
              <option key={n} value={n}>
                {n}
              </option>
            ))}
          </select>
        </FormField>
      </div>
      {nights > 0 && (
        <div className="mt-8 rounded-2xl bg-secondary/60 p-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-6 text-sm">
              <span className="inline-flex items-center gap-2">
                <Calendar className="size-4 text-gold" />
                {nights} ليلة
              </span>
              <span className="inline-flex items-center gap-2">
                <Users className="size-4 text-gold" />
                {adults} بالغين
              </span>
              {Number(children) > 0 && (
                <span className="inline-flex items-center gap-2">
                  <Baby className="size-4 text-gold" />
                  {children} أطفال
                </span>
              )}
            </div>
            <p className="font-display text-2xl text-gold">
              ≈ ${estimatedTotal} USD
            </p>
          </div>
          <p className="mt-2 text-xs text-muted-foreground">
            تقدير فقط — السعر النهائي يشمل الضرائب والعروض ويُؤكد عبر واتساب.
          </p>
        </div>
      )}
    </div>
  );
}

function StepGuest({
  fullName,
  phone,
  email,
  nationality,
  specialRequests,
  onFullName,
  onPhone,
  onEmail,
  onNationality,
  onSpecialRequests,
}: {
  fullName: string;
  phone: string;
  email: string;
  nationality: string;
  specialRequests: string;
  onFullName: (v: string) => void;
  onPhone: (v: string) => void;
  onEmail: (v: string) => void;
  onNationality: (v: string) => void;
  onSpecialRequests: (v: string) => void;
}) {
  return (
    <div>
      <h2 className="font-display text-3xl">بيانات التواصل</h2>
      <p className="mt-2 text-muted-foreground">
        ستُرسل هذه البيانات مع طلب الحجز على واتساب {WHATSAPP_DISPLAY}.
      </p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        <FormField label="الاسم الكامل *" className="sm:col-span-2">
          <input
            value={fullName}
            onChange={(e) => onFullName(e.target.value)}
            className={inputClass}
            placeholder="مثال: أحمد محمد"
            required
          />
        </FormField>
        <FormField label="رقم الهاتف / واتساب *">
          <input
            type="tel"
            value={phone}
            onChange={(e) => onPhone(e.target.value)}
            className={inputClass}
            placeholder="010xxxxxxxx"
            dir="ltr"
            required
          />
        </FormField>
        <FormField label="البريد الإلكتروني">
          <input
            type="email"
            value={email}
            onChange={(e) => onEmail(e.target.value)}
            className={inputClass}
            placeholder="email@example.com"
            dir="ltr"
          />
        </FormField>
        <FormField label="الجنسية">
          <input
            value={nationality}
            onChange={(e) => onNationality(e.target.value)}
            className={inputClass}
            placeholder="مصر"
          />
        </FormField>
        <FormField label="طلبات خاصة" className="sm:col-span-2">
          <textarea
            rows={4}
            value={specialRequests}
            onChange={(e) => onSpecialRequests(e.target.value)}
            className={inputClass}
            placeholder="تأخير وصول، سرير أطفال، عيد ميلاد..."
          />
        </FormField>
      </div>
    </div>
  );
}

function StepPayment({
  selected,
  onSelect,
}: {
  selected: PaymentMethodId;
  onSelect: (id: PaymentMethodId) => void;
}) {
  return (
    <div>
      <h2 className="font-display text-3xl">طريقة الدفع</h2>
      <p className="mt-2 text-muted-foreground">
        لا يتم خصم مبلغ من الموقع — تنسّق الدفع مع الاستقبال عبر واتساب بعد
        التأكيد.
      </p>
      <div className="mt-8 grid gap-3">
        {PAYMENT_OPTIONS.map((opt) => (
          <button
            key={opt.id}
            type="button"
            onClick={() => onSelect(opt.id)}
            className={cn(
              "rounded-2xl border p-5 text-right transition",
              selected === opt.id
                ? "border-gold bg-gold/5 ring-2 ring-gold/30"
                : "border-border hover:border-gold/40",
            )}
          >
            <p className="font-medium">{opt.title}</p>
            <p className="mt-1 text-sm text-muted-foreground">{opt.desc}</p>
          </button>
        ))}
      </div>
      <p className="mt-6 flex items-start gap-2 text-xs text-muted-foreground">
        <ShieldCheck className="mt-0.5 size-4 shrink-0 text-gold" />
        الحجز عبر واتساب آمن وسريع — فريقنا يرد خلال ساعات العمل ويؤكد التوفر
        والسعر النهائي.
      </p>
    </div>
  );
}

function StepConfirm({
  unit,
  categoryLabel,
  checkIn,
  checkOut,
  nights,
  adults,
  children,
  fullName,
  phone,
  email,
  paymentMethod,
  estimatedTotal,
  acceptedTerms,
  onAcceptedTerms,
  whatsappMessage,
}: {
  unit: Accommodation;
  categoryLabel: string;
  checkIn: string;
  checkOut: string;
  nights: number;
  adults: string;
  children: string;
  fullName: string;
  phone: string;
  email: string;
  paymentMethod: PaymentMethodId;
  estimatedTotal: number;
  acceptedTerms: boolean;
  onAcceptedTerms: (v: boolean) => void;
  whatsappMessage: string;
}) {
  const [termsError, setTermsError] = useState(false);
  const paymentLabel =
    PAYMENT_OPTIONS.find((p) => p.id === paymentMethod)?.title ?? "";

  return (
    <div>
      <h2 className="font-display text-3xl">ملخص الحجز</h2>
      <p className="mt-2 text-muted-foreground">
        راجع التفاصيل ثم أرسل الطلب على واتساب — سنؤكد الحجز في أقرب وقت.
      </p>

      <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_280px]">
        <dl className="space-y-4 rounded-2xl bg-secondary/50 p-6 text-sm">
          <SummaryRow label="الإقامة" value={categoryLabel} />
          <SummaryRow label="الوحدة" value={unit.nameAr} />
          <SummaryRow label="الوصول" value={checkIn} />
          <SummaryRow label="المغادرة" value={checkOut} />
          <SummaryRow label="الليالي" value={String(nights)} />
          <SummaryRow
            label="الضيوف"
            value={`${adults} بالغين، ${children} أطفال`}
          />
          <SummaryRow label="الاسم" value={fullName} />
          <SummaryRow label="الهاتف" value={phone} />
          {email && <SummaryRow label="البريد" value={email} />}
          <SummaryRow label="الدفع" value={paymentLabel} />
          <SummaryRow
            label="التقدير"
            value={`≈ $${estimatedTotal} USD`}
            highlight
          />
        </dl>

        <div className="overflow-hidden rounded-2xl shadow-soft">
          <img
            src={unit.image}
            alt={unit.nameAr}
            className="h-full min-h-[200px] w-full object-cover"
          />
        </div>
      </div>

      <details className="mt-6 rounded-2xl border border-border bg-background p-4">
        <summary className="cursor-pointer text-sm font-medium">
          معاينة رسالة واتساب
        </summary>
        <pre className="mt-3 max-h-48 overflow-auto whitespace-pre-wrap rounded-xl bg-muted p-4 text-xs leading-relaxed">
          {whatsappMessage}
        </pre>
      </details>

      <label className="mt-6 flex cursor-pointer items-start gap-3">
        <Checkbox
          checked={acceptedTerms}
          onCheckedChange={(v) => onAcceptedTerms(v === true)}
          className="mt-1"
        />
        <span className="text-sm text-muted-foreground">
          أوافق على أن هذا الطلب استفسار حجز وليس تأكيداً نهائياً حتى يرد فريق
          بانوراما عبر واتساب، وأن الأسعار والتوفر قابلة للتغيير.
        </span>
      </label>

      <div className="mt-8 flex flex-wrap gap-3">
        {termsError && (
          <p className="w-full text-sm text-destructive">
            يجب الموافقة على الشروط قبل الإرسال.
          </p>
        )}
        <button
          type="button"
          onClick={() => {
            if (!acceptedTerms) {
              setTermsError(true);
              return;
            }
            setTermsError(false);
            window.open(
              whatsappLink(whatsappMessage),
              "_blank",
              "noopener,noreferrer",
            );
          }}
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#25D366] px-8 py-4 text-sm font-medium text-white shadow-soft transition hover:opacity-90 sm:flex-none"
        >
          <MessageCircle className="size-5" />
          إرسال الحجز على واتساب
        </button>
        <a
          href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(`حجز — ${unit.nameAr}`)}&body=${encodeURIComponent(whatsappMessage)}`}
          className="inline-flex items-center justify-center gap-2 rounded-full border border-input px-6 py-4 text-xs font-medium uppercase tracking-[0.18em] transition hover:bg-secondary"
        >
          <Mail className="size-4" />
          أو عبر البريد
        </a>
      </div>
    </div>
  );
}

function SummaryRow({
  label,
  value,
  highlight,
}: {
  label: string;
  value: string;
  highlight?: boolean;
}) {
  return (
    <div className="flex justify-between gap-4 border-b border-border/60 pb-3 last:border-0">
      <dt className="text-muted-foreground">{label}</dt>
      <dd className={cn("font-medium", highlight && "text-gold")}>{value}</dd>
    </div>
  );
}

function FormField({
  label,
  children,
  className,
}: {
  label: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <label className={cn("block", className)}>
      <span className="block text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
        {label}
      </span>
      <div className="mt-1.5">{children}</div>
    </label>
  );
}

function ContactChip({
  icon: Icon,
  title,
  value,
  href,
}: {
  icon: typeof MessageCircle;
  title: string;
  value: string;
  href: string;
}) {
  return (
    <a
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel="noreferrer"
      className="flex items-center gap-3 rounded-2xl bg-card p-4 transition hover:shadow-soft"
    >
      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-gold text-[oklch(0.18_0.04_240)]">
        <Icon className="size-4" />
      </span>
      <div>
        <p className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
          {title}
        </p>
        <p className="mt-0.5 text-sm font-medium">{value}</p>
      </div>
    </a>
  );
}

const inputClass =
  "w-full rounded-lg border border-input bg-background px-4 py-2.5 text-sm focus:border-gold focus:outline-none";
