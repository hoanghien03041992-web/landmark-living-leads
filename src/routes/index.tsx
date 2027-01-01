import { createFileRoute } from "@tanstack/react-router";
import { Phone } from "lucide-react";

import livingRoom from "@/assets/phong-khach.webp.asset.json";
import heroTall from "@/assets/sai-gon-toi-doc.webp.asset.json";
import heroWide from "@/assets/sai-gon-toi.webp.asset.json";
import { LeadForm } from "@/components/lead-form";
import { Button } from "@/components/ui/button";
import { PHONE_DISPLAY, PHONE_HREF } from "@/lib/contact";

const title = "Căn hộ chung cư TP. Hồ Chí Minh | Chung Cư Tốt";
const description =
  "Tìm mua căn hộ chung cư tại TP. Hồ Chí Minh. Để lại số, chúng tôi gọi lại và tìm căn hợp với bạn.";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main>
      <section className="relative isolate flex min-h-svh flex-col overflow-hidden bg-night text-night-foreground">
        <picture>
          <source media="(orientation: portrait)" srcSet={heroTall.url} />
          <img
            src={heroWide.url}
            alt="Gia đình trẻ ngắm Sài Gòn lên đèn từ ban công căn hộ"
            fetchPriority="high"
            className="animate-settle absolute inset-0 -z-20 size-full object-cover object-[70%_50%] portrait:object-bottom"
          />
        </picture>
        <div className="absolute inset-0 -z-10 bg-linear-to-t from-night/85 via-night/10 to-night/35 landscape:bg-linear-to-r landscape:from-night/75 landscape:via-night/25 landscape:to-transparent" />

        <div className="flex flex-1 flex-col px-6 py-7 sm:px-10 lg:px-16 lg:py-10">
          <p className="text-lg font-semibold">chungcutot.net</p>

          <div className="flex flex-1 flex-col justify-between landscape:justify-center">
            <h1 className="animate-rise mt-10 font-display text-[clamp(2.75rem,12.5vw,6rem)] leading-[1.08] font-extrabold tracking-[-0.03em] landscape:mt-6 landscape:text-[clamp(2.5rem,min(7vw,13svh),6.5rem)]">
              Chiều về,
              <br />
              ngắm Sài Gòn
              <br />
              từ nhà mình.
            </h1>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 sm:gap-x-8 landscape:mt-10">
              <Button asChild variant="sun" size="pill">
                <a href="#tu-van">Nhận tư vấn</a>
              </Button>
              <a
                href={PHONE_HREF}
                className="inline-flex h-14 items-center gap-2.5 text-lg font-semibold underline-offset-4 hover:underline"
              >
                <Phone className="size-5" aria-hidden />
                {PHONE_DISPLAY}
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="tu-van" className="grid lg:min-h-svh lg:grid-cols-[55fr_45fr]">
        <div className="relative isolate flex min-h-[56svh] items-end overflow-hidden bg-night text-night-foreground">
          <img
            src={livingRoom.url}
            alt="Phòng khách căn hộ nhìn ra sông Sài Gòn"
            loading="lazy"
            className="absolute inset-0 -z-20 size-full object-cover"
          />
          <div className="absolute inset-0 -z-10 bg-linear-to-t from-night via-night/30 via-45% to-transparent" />
          <p className="px-6 py-8 font-display text-[clamp(2.25rem,4.6vw,4.25rem)] leading-[1.1] font-extrabold tracking-[-0.025em] sm:px-10 lg:px-16 lg:py-14">
            Kể chúng tôi nghe
            <br />
            căn bạn đang tìm.
          </p>
        </div>

        <div className="flex items-center px-6 py-12 sm:px-10 lg:px-16">
          <div className="mx-auto w-full max-w-md">
            <LeadForm />
          </div>
        </div>
      </section>
    </main>
  );
}
