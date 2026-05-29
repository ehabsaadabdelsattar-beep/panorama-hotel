/** رقم واتساب الحجز: 01026296556 */
export const WHATSAPP_NUMBER = "201026296556";
export const WHATSAPP_DISPLAY = "010 2629 6556";
export const CONTACT_EMAIL = "reservations@panoramahotels.com";

export function whatsappLink(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export type PaymentMethodId =
  | "pay_at_hotel"
  | "bank_transfer"
  | "vodafone_cash"
  | "instapay"
  | "deposit";

const PAYMENT_LABELS: Record<PaymentMethodId, string> = {
  pay_at_hotel: "الدفع عند الوصول",
  bank_transfer: "تحويل بنكي",
  vodafone_cash: "فودافون كاش",
  instapay: "إنستاباي",
  deposit: "عربون (يُحدد عبر واتساب)",
};

export interface BookingPayload {
  categoryLabel: string;
  unitNameAr: string;
  unitNameEn: string;
  checkIn: string;
  checkOut: string;
  nights: number;
  adults: number;
  children: number;
  fullName: string;
  phone: string;
  email: string;
  nationality: string;
  specialRequests: string;
  paymentMethod: PaymentMethodId;
  estimatedTotal: number;
  currency: string;
}

export function buildBookingWhatsAppMessage(data: BookingPayload): string {
  const payment = PAYMENT_LABELS[data.paymentMethod];
  const lines = [
    "🏨 *طلب حجز — فندق بانوراما*",
    "━━━━━━━━━━━━━━━━",
    "",
    `📋 *نوع الإقامة:* ${data.categoryLabel}`,
    `🏠 *الوحدة:* ${data.unitNameAr} (${data.unitNameEn})`,
    "",
    `📅 *تاريخ الوصول:* ${data.checkIn}`,
    `📅 *تاريخ المغادرة:* ${data.checkOut}`,
    `🌙 *عدد الليالي:* ${data.nights}`,
    `👥 *البالغون:* ${data.adults} | *الأطفال:* ${data.children}`,
    "",
    "👤 *بيانات الضيف*",
    `• الاسم: ${data.fullName}`,
    `• الهاتف: ${data.phone}`,
    `• البريد: ${data.email || "—"}`,
    `• الجنسية: ${data.nationality || "—"}`,
    "",
    `💳 *طريقة الدفع المفضلة:* ${payment}`,
    `💰 *التقدير التقريبي:* ${data.estimatedTotal} ${data.currency} (السعر النهائي يُؤكد من الاستقبال)`,
    "",
  ];

  if (data.specialRequests.trim()) {
    lines.push(`📝 *ملاحظات:*`, data.specialRequests.trim(), "");
  }

  lines.push(
    "أرجو تأكيد التوفر والسعر النهائي وإرسال تفاصيل الدفع إن لزم.",
    "شكراً لكم 🙏",
  );

  return lines.join("\n");
}

export const defaultBookingMessage = `مرحباً فندق بانوراما،

أود الاستفسار عن توفر الغرف أو الشاليهات.

تاريخ الوصول:
تاريخ المغادرة:
عدد البالغين:
عدد الأطفال:
نوع الإقامة:

أرجو إرسال أفضل عرض متاح. شكراً`;

export function roomBookingMessage(room: string) {
  return `مرحباً فندق بانوراما،

أود حجز: ${room}

تاريخ الوصول:
تاريخ المغادرة:
عدد الضيوف:

أرجو التوفر والسعر. شكراً`;
}
