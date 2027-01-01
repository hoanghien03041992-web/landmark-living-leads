import { useMutation } from "@tanstack/react-query";
import { useHydrated } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { Check, House, Phone, User } from "lucide-react";
import { useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { PHONE_DISPLAY, PHONE_HREF } from "@/lib/contact";
import { leadSchema, type Lead } from "@/lib/lead-schema";
import { sendLead } from "@/lib/leads.functions";

type FieldErrors = {
  name?: string | undefined;
  phone?: string | undefined;
  need?: string | undefined;
};

// Soft filled pills with the hint inside keep the card short; labels stay for screen readers.
const fieldClass =
  "h-12 rounded-3xl border-transparent bg-secondary pr-4 pl-11 text-base shadow-none focus-visible:border-primary focus-visible:bg-card focus-visible:ring-1 focus-visible:ring-primary aria-invalid:border-destructive md:text-base";
const iconClass =
  "pointer-events-none absolute top-1/2 left-4 size-[1.125rem] -translate-y-1/2 text-primary";

function FieldError({ id, message }: { id: string; message: string | undefined }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-1 pl-4 text-sm text-destructive">
      {message}
    </p>
  );
}

export function LeadForm() {
  const hydrated = useHydrated();
  const send = useServerFn(sendLead);
  const [errors, setErrors] = useState<FieldErrors>({});
  const mutation = useMutation({
    mutationFn: async (lead: Lead) => {
      const { delivered } = await send({ data: lead });
      if (!delivered) throw new Error("Lead not delivered");
    },
  });

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const parsed = leadSchema.safeParse(Object.fromEntries(new FormData(form)));
    if (!parsed.success) {
      const fields = parsed.error.flatten().fieldErrors;
      setErrors({ name: fields.name?.[0], phone: fields.phone?.[0], need: fields.need?.[0] });
      const first = fields.name ? "name" : fields.phone ? "phone" : "need";
      form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    setErrors({});
    mutation.mutate(parsed.data);
  }

  if (mutation.isSuccess) {
    return (
      <div role="status" className="animate-rise grid justify-items-center py-10 text-center">
        <span className="grid size-14 place-items-center rounded-full bg-sun text-sun-foreground">
          <Check className="size-7" aria-hidden />
        </span>
        <h2 className="mt-6 font-display text-4xl font-extrabold tracking-tight">Đã nhận.</h2>
        <p className="mt-2 text-lg">Chúng tôi sẽ gọi lại cho bạn.</p>
      </div>
    );
  }

  return (
    <form method="post" noValidate onSubmit={handleSubmit} className="grid gap-4">
      <h2 className="@container text-center text-balance">
        <span className="block font-display text-[clamp(0.9rem,6.2cqi,1.2rem)] leading-tight font-extrabold tracking-tight">
          Bạn đang quan tâm căn hộ nào?
        </span>{" "}
        <span className="mt-0.5 block text-[clamp(0.75rem,4.9cqi,0.95rem)] leading-snug font-medium">
          Hãy để tôi tư vấn nhanh cho bạn nhé!
        </span>
      </h2>

      <div className="grid gap-2.5">
        <div>
          <Label htmlFor="name" className="sr-only">
            Tên của bạn
          </Label>
          <div className="relative">
            <User className={iconClass} aria-hidden />
            <Input
              id="name"
              name="name"
              placeholder="Tên của bạn"
              autoComplete="name"
              enterKeyHint="next"
              maxLength={100}
              aria-invalid={Boolean(errors.name)}
              aria-describedby="name-error"
              className={fieldClass}
            />
          </div>
          <FieldError id="name-error" message={errors.name} />
        </div>
        <div>
          <Label htmlFor="phone" className="sr-only">
            Số điện thoại
          </Label>
          <div className="relative">
            <Phone className={iconClass} aria-hidden />
            <Input
              id="phone"
              name="phone"
              placeholder="Số điện thoại"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              enterKeyHint="send"
              maxLength={30}
              aria-invalid={Boolean(errors.phone)}
              aria-describedby="phone-error"
              className={fieldClass}
            />
          </div>
          <FieldError id="phone-error" message={errors.phone} />
        </div>
        <div>
          <Label htmlFor="need" className="sr-only">
            Bạn đang tìm căn thế nào? (không bắt buộc)
          </Label>
          <div className="relative">
            <House className={iconClass} aria-hidden />
            <Textarea
              id="need"
              name="need"
              placeholder="Căn bạn tìm (nếu có)"
              rows={1}
              maxLength={1000}
              aria-describedby="need-error"
              className={`${fieldClass} field-sizing-content block h-auto max-h-28 min-h-12 resize-none py-[0.6875rem]`}
            />
          </div>
          <FieldError id="need-error" message={errors.need} />
        </div>
      </div>

      <div className="sr-only" aria-hidden>
        <label htmlFor="website">Website</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      {mutation.isError && (
        <p role="alert" className="text-destructive">
          Chưa gửi được. Bạn thử lại hoặc gọi{" "}
          <a href={PHONE_HREF} className="font-semibold whitespace-nowrap underline">
            {PHONE_DISPLAY}
          </a>
          .
        </p>
      )}

      <Button
        type="submit"
        size="pill"
        disabled={!hydrated || mutation.isPending}
        className="h-12 text-base"
      >
        {mutation.isPending ? "Đang gửi…" : "Gửi"}
      </Button>
    </form>
  );
}
