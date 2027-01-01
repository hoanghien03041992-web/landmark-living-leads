import { House, Pause, Play } from "lucide-react";
import { useEffect, useState } from "react";

import { Label } from "@/components/ui/label";

const hints = [
  "2 phòng ngủ, tầm 5 tỷ",
  "Gần trường học cho con",
  "View sông, có ban công",
  "Mua để cho thuê",
] as const;

const TYPE_MS = 70;
const HOLD_MS = 1800;

// Types the sample needs one after another, like a placeholder that keeps running.
function useTypedHint(playing: boolean) {
  const [step, setStep] = useState<{ hint: number; shown: number }>({
    hint: 0,
    shown: hints[0].length,
  });
  const text = hints[step.hint] ?? hints[0];

  useEffect(() => {
    if (!playing) return;
    const done = step.shown >= text.length;
    const id = setTimeout(
      () =>
        setStep(
          done
            ? { hint: (step.hint + 1) % hints.length, shown: 1 }
            : { hint: step.hint, shown: step.shown + 1 },
        ),
      done ? HOLD_MS : TYPE_MS,
    );
    return () => clearTimeout(id);
  }, [playing, step, text]);

  // A stopped hint reads as a whole phrase, not a cut-off one.
  return playing ? text.slice(0, step.shown) : text;
}

export function NeedField() {
  const [filled, setFilled] = useState(false);
  const [playing, setPlaying] = useState(false);
  const hint = useTypedHint(playing && !filled);

  // Decided after mount: the server cannot read the visitor's motion setting.
  useEffect(() => {
    setPlaying(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  return (
    <div className="relative rounded-3xl border border-transparent bg-secondary pt-2.5 pr-3 pb-2 pl-11 has-[textarea:focus-visible]:border-primary has-[textarea:focus-visible]:bg-card has-[textarea:focus-visible]:ring-1 has-[textarea:focus-visible]:ring-primary">
      <House
        className="pointer-events-none absolute top-1/2 left-4 size-[1.125rem] -translate-y-1/2 text-primary"
        aria-hidden
      />
      <Label htmlFor="need" className="block text-[0.8125rem] leading-tight whitespace-nowrap">
        Nhu cầu tìm căn hộ của bạn<span className="sr-only"> (không bắt buộc)</span>
      </Label>
      <div className="relative mt-0.5">
        <textarea
          id="need"
          name="need"
          rows={1}
          maxLength={1000}
          aria-describedby="need-error"
          onChange={(event) => setFilled(event.target.value !== "")}
          className="block field-sizing-content max-h-24 min-h-6 w-full resize-none bg-transparent text-base leading-6 focus-visible:outline-hidden"
        />
        {!filled && (
          <>
            <span
              aria-hidden
              className="pointer-events-none absolute inset-y-0 left-0 text-[0.9375rem] leading-6 whitespace-nowrap text-muted-foreground max-[350px]:text-[0.8125rem]"
            >
              {hint}
            </span>
            <button
              type="button"
              onClick={() => setPlaying((current) => !current)}
              aria-label={playing ? "Dừng chữ gợi ý" : "Chạy chữ gợi ý"}
              className="absolute -right-1 -bottom-1 grid size-8 cursor-pointer place-items-center rounded-full text-muted-foreground/70 hover:text-foreground focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-hidden"
            >
              {playing ? (
                <Pause className="size-3" aria-hidden />
              ) : (
                <Play className="size-3" aria-hidden />
              )}
            </button>
          </>
        )}
      </div>
    </div>
  );
}
