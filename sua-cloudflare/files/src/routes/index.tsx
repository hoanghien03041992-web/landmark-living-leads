import { createFileRoute } from "@tanstack/react-router";
import { ArrowDown, Phone } from "lucide-react";

import { LeadForm } from "@/components/lead-form";
import { Button } from "@/components/ui/button";
import { PHONE_DISPLAY, PHONE_HREF } from "@/lib/contact";

// Ảnh nằm trong public/images, phục vụ trực tiếp từ Cloudflare.
const roomTall = { url: "/images/room-tall.webp" };
const roomWide = { url: "/images/room-wide.webp" };
const familyTall = { url: "/images/hero-m.webp" };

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

// Phones and upright tablets stack two photos: the family on the balcony, then the
// living room above the form. Wide screens keep the living room behind everything.
function Index() {
  return (
    <main className="wide:relative wide:isolate wide:grid wide:min-h-svh wide:grid-cols-[minmax(0,1fr)_min(21rem,46vw)] wide:content-start wide:gap-x-8 wide:overflow-hidden wide:bg-night wide:px-10 wide:pt-[3.25rem] wide:pb-6 lg:wide:content-center lg:wide:items-center lg:wide:px-16 lg:wide:pt-[4.25rem] lg:wide:pb-10">
      <section className="relative isolate flex min-h-[90svh] flex-col overflow-hidden bg-night px-5 pt-4 pb-6 text-night-foreground sm:px-10 sm:pt-8 wide:static wide:isolation-auto wide:block wide:min-h-0 wide:overflow-visible wide:bg-transparent wide:p-0">
        <picture>
          <source
            media="(min-width: 64rem), (min-width: 40rem) and (min-aspect-ratio: 4/3)"
            srcSet={roomWide.url}
          />
          <img
            src={familyTall.url}
            alt="Căn hộ nhìn ra sông Sài Gòn và Landmark 81"
            fetchPriority="high"
            className="animate-settle absolute inset-0 -z-20 size-full object-cover object-top wide:object-[40%_50%]"
          />
        </picture>
        <div className="photo-shade absolute inset-0 -z-10" />

        <p className="photo-text text-lg font-semibold wide:absolute wide:top-6 wide:left-10 lg:wide:top-10 lg:wide:left-16">
          chungcutot.net
        </p>

        <div className="@container mt-3 sm:mt-6 lg:mt-0">
          <h1 className="photo-text animate-rise font-display text-[clamp(1.25rem,8.9cqi,4.25rem)] leading-[1.15] font-extrabold tracking-[-0.03em] whitespace-nowrap">
            Chiều về, ngắm Sài Gòn
            <br />
            từ nhà mình.
          </h1>
        </div>
        <Button
          asChild
          variant="sun"
          size="pill"
          className="call-ring mt-4 ml-[5px] h-10 gap-2 self-start px-4 text-base font-semibold tabular-nums lg:mt-7 lg:h-11 lg:px-5 lg:text-lg [&_svg]:size-4"
        >
          <a href={PHONE_HREF}>
            <Phone aria-hidden />
            Gọi {PHONE_DISPLAY}
          </a>
        </Button>

        <a
          href="#tu-van"
          className="mt-auto inline-flex h-12 items-center gap-2 self-start rounded-full bg-night/60 px-6 text-base font-semibold backdrop-blur-md focus-visible:ring-3 focus-visible:ring-night-foreground focus-visible:outline-hidden wide:hidden"
        >
          Nhận tư vấn
          <ArrowDown className="size-5" aria-hidden />
        </a>
      </section>

      <section className="bg-card wide:bg-transparent">
        <img
          src={roomTall.url}
          alt="Phòng khách căn hộ nhìn ra Landmark 81"
          loading="lazy"
          width={1152}
          height={2048}
          className="block aspect-[4/3] w-full object-cover object-[50%_21%] sm:aspect-video wide:hidden"
        />
        <div
          id="tu-van"
          className="relative scroll-mt-20 bg-card px-5 pt-5 pb-7 text-card-foreground wide:rounded-2xl wide:pb-5 wide:shadow-2xl wide:shadow-night/40"
        >
          <div className="mx-auto max-w-md">
            <LeadForm />
          </div>
        </div>
      </section>
    </main>
  );
}
