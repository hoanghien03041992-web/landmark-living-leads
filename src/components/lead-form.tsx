import { useMutation } from "@tanstack/react-query";
import { useHydrated } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { Check } from "lucide-react";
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

const fieldClass = "rounded-lg px-3.5 text-base md:text-base focus-visible:ring-2";

function FieldError({ id, message }: { id: string; message: string | undefined }) {
  if (!message) return null;
  return (
    <p id={id} className="text-sm text-destructive">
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
    <form method="post" noValidate onSubmit={handleSubmit} className="grid gap-3">
      <h2 className="@container mb-1 text-center text-balance">
        <span className="block font-display text-[clamp(0.9rem,6.2cqi,1.2rem)] leading-tight font-extrabold tracking-tight">
          Bạn đang quan tâm căn hộ nào?
        </span>{" "}
        <span className="mt-1 block text-[clamp(0.75rem,4.9cqi,0.95rem)] leading-snug font-medium">
          Hãy để tôi tư vấn nhanh cho bạn nhé!
        </span>
      </h2>

      <div className="grid gap-1.5">
        <Label htmlFor="name">Tên của bạn</Label>
        <Input
          id="name"
          name="name"
          autoComplete="name"
          enterKeyHint="next"
          maxLength={100}
          aria-invalid={Boolean(errors.name)}
          aria-describedby="name-error"
          className={`h-11 ${fieldClass}`}
        />
        <FieldError id="name-error" message={errors.name} />
      </div>

      <div className="grid gap-1.5">
        <Label htmlFor="phone">Số điện thoại</Label>
        <Input
          id="phone"
          name="phone"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          enterKeyHint="send"
          maxLength={30}
          aria-invalid={Boolean(errors.phone)}
          aria-describedby="phone-error"
          className={`h-11 ${fieldClass}`}
        />
        <FieldError id="phone-error" message={errors.phone} />
      </div>

      <div className="grid gap-1.5">
        <Label htmlFor="need" className="leading-snug">
          Bạn đang tìm căn thế nào?{" "}
          <span className="text-xs font-normal whitespace-nowrap text-muted-foreground">
            (không bắt buộc)
          </span>
        </Label>
        <Textarea
          id="need"
          name="need"
          maxLength={1000}
          placeholder="Ví dụ: 2 phòng ngủ, Bình Thạnh, khoảng 5 tỷ"
          aria-describedby="need-error"
          className={`min-h-16 resize-none py-2 ${fieldClass}`}
        />
        <FieldError id="need-error" message={errors.need} />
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
        className="mt-1 h-11 text-base"
      >
        {mutation.isPending ? "Đang gửi…" : "Gửi"}
      </Button>
    </form>
  );
}
