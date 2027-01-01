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
    <main className="relative isolate flex min-h-svh flex-col overflow-hidden bg-night px-4 py-4 text-night-foreground sm:px-10 sm:py-6 lg:px-16 lg:py-10">
      <picture>
        <source
          media="(min-width: 64rem), (min-width: 40rem) and (min-aspect-ratio: 4/3)"
          srcSet={roomWide.url}
        />
        <img
          src={roomTall.url}
          alt="Phòng khách căn hộ nhìn ra sông Sài Gòn và Landmark 81"
          fetchPriority="high"
          className="animate-settle absolute inset-0 -z-20 h-full w-[145%] max-w-none object-cover object-left-top sm:w-full sm:object-top wide:object-[40%_50%]"
        />
      </picture>
      <div className="photo-shade absolute inset-0 -z-10" />

      <p className="photo-text text-lg font-semibold">chungcutot.net</p>

      <div className="grid flex-1 content-between gap-y-16 sm:gap-y-36 wide:grid-cols-[minmax(0,1fr)_min(26rem,46vw)] lg:content-center lg:items-center wide:gap-x-8 lg:gap-x-16">
        <div className="mt-3 sm:mt-6 lg:mt-0">
          <h1 className="photo-text animate-rise font-display text-[clamp(2.25rem,11vw,5rem)] leading-[1.08] font-extrabold tracking-[-0.03em] wide:text-[clamp(2.1rem,min(5.6vw,12svh),6rem)]">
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
            className="call-ring mt-5 ml-[7px] h-12 gap-2.5 px-5 font-semibold tabular-nums lg:mt-8 lg:h-13 lg:px-6 lg:text-xl [&_svg]:size-5"
          >
            <a href={PHONE_HREF}>
              <Phone aria-hidden />
              Gọi {PHONE_DISPLAY}
            </a>
          </Button>
        </div>

        <div className="mx-auto w-full max-w-md rounded-2xl bg-card p-4 text-card-foreground shadow-2xl shadow-night/40 sm:p-6 lg:p-8 wide:mx-0">
          <LeadForm />
        </div>
      </div>
    </main>
  );
}
