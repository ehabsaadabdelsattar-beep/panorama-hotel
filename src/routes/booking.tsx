import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { BookingWizard } from "@/components/booking/BookingWizard";
import type { AccommodationCategory } from "@/lib/accommodations";
import hero from "@/assets/pool.jpg";

type BookingSearch = {
  type?: AccommodationCategory;
  unit?: string;
};

export const Route = createFileRoute("/booking")({
  validateSearch: (search: Record<string, unknown>): BookingSearch => ({
    type:
      search.type === "room" || search.type === "chalet"
        ? search.type
        : undefined,
    unit: typeof search.unit === "string" ? search.unit : undefined,
  }),
  component: BookingPage,
  head: () => ({
    meta: [
      { title: "حجز الغرف والشاليهات — Panorama Hotels" },
      {
        name: "description",
        content:
          "احجز غرفتك أو شاليهك في بانوراما شرم الشيخ — حجز كامل عبر واتساب مع خيارات الدفع.",
      },
      { property: "og:title", content: "حجز — Panorama Hotels" },
      {
        property: "og:description",
        content: "غرف، شاليهات، تواريخ، دفع — التأكيد عبر واتساب.",
      },
      { property: "og:image", content: hero },
      { property: "twitter:image", content: hero },
    ],
  }),
});

function BookingPage() {
  const { type, unit } = Route.useSearch();

  return (
    <>
      <PageHero
        image={hero}
        eyebrow="الحجز"
        title="احجز إقامتك في البحر الأحمر"
        subtitle="غرف فاخرة وشاليهات عائلية — أكمل طلبك في دقائق وأرسله مباشرة على واتساب."
      />
      <section className="bg-secondary/40 py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <BookingWizard initialCategory={type} initialUnitId={unit} />
        </div>
      </section>
    </>
  );
}
