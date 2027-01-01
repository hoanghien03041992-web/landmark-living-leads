import { createFileRoute } from "@tanstack/react-router";
import { Phone } from "lucide-react";

import roomTall from "@/assets/phong-khach-landmark-doc.webp.asset.json";
import roomWide from "@/assets/phong-khach-landmark.webp.asset.json";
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
    <main className="relative isolate flex min-h-svh flex-col overflow-hidden bg-night px-5 py-6 text-night-foreground sm:px-10 lg:px-16 lg:py-10">
      <picture>
        <source media="(max-width: 1023px)" srcSet={roomTall.url} />
        <img
          src={roomWide.url}
          alt="Phòng khách căn hộ nhìn ra sông Sài Gòn và Landmark 81"
          fetchPriority="high"
          className="animate-settle absolute inset-0 -z-20 size-full object-cover object-top lg:object-[40%_50%]"
        />
      </picture>
      <div className="photo-shade absolute inset-0 -z-10" />

      <p className="photo-text text-lg font-semibold">chungcutot.net</p>

      <div className="grid flex-1 content-between gap-y-36 lg:grid-cols-[minmax(0,1fr)_26rem] lg:content-center lg:items-center lg:gap-x-16">
        <div className="mt-6 lg:mt-0">
          <h1 className="photo-text animate-rise font-display text-[clamp(2.5rem,11.5vw,5rem)] leading-[1.08] font-extrabold tracking-[-0.03em] lg:text-[clamp(3rem,min(5.6vw,12svh),6rem)]">
            Chiều về,
            <br />
            ngắm Sài Gòn
            <br />
            từ nhà mình.
          </h1>
          <Button
            asChild
            variant="sun"
            size="pill"
            className="call-ring mt-6 ml-[7px] h-12 gap-2.5 px-5 font-bold tabular-nums lg:mt-8 lg:h-13 lg:px-6 lg:text-xl [&_svg]:size-5"
          >
            <a href={PHONE_HREF}>
              <Phone aria-hidden />
              Gọi {PHONE_DISPLAY}
            </a>
          </Button>
        </div>

        <div className="mx-auto w-full max-w-md rounded-2xl bg-card p-5 text-card-foreground shadow-2xl shadow-night/40 sm:p-8 lg:mx-0">
          <LeadForm />
        </div>
      </div>
    </main>
  );
}
