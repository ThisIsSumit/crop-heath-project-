"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion } from "framer-motion";
import { AlertTriangle, FlaskConical, Info, Lightbulb, ScanLine, Sparkles } from "lucide-react";
import { useRouter } from "next/navigation";
import { useId, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { apiFetch, ClientApiError, useApi } from "@/lib/api/client";
import { checkPhoto, prepareUpload } from "@/lib/image/prepare-upload";
import { useLanguage } from "@/lib/i18n/provider";
import { PLANT_PARTS, type CropSummary } from "@/lib/types";
import { cn } from "@/lib/utils";
import { AnalyzingStatus } from "./analyzing-status";
import { CropSelect } from "./crop-select";
import { PartPicker } from "./part-picker";
import { PhotoDropzone } from "./photo-dropzone";

/** Messages are translation keys from `t.scanner.errors`. */
const scanSchema = z.object({
  cropSlug: z.string({ error: "crop" }).min(1, "crop"),
  affectedPart: z.enum(PLANT_PARTS, { error: "part" }),
  photo: z
    .custom<File>((v) => typeof File !== "undefined" && v instanceof File, { error: "photo" })
    .superRefine((file, ctx) => {
      const problem = checkPhoto(file);
      if (problem) ctx.addIssue({ code: "custom", message: problem });
    }),
});

type ScanValues = z.infer<typeof scanSchema>;
type ErrorKey = keyof ReturnType<typeof useLanguage>["t"]["scanner"]["errors"];

export function DiseaseScanner({ defaultCrop, className }: { defaultCrop?: string; className?: string }) {
  const { t, l } = useLanguage();
  const router = useRouter();
  const ids = { crop: useId(), part: useId(), photo: useId(), cropErr: useId(), photoErr: useId() };
  const cropsQuery = useApi<{ crops: CropSummary[] }>("/api/crops");
  const modeQuery = useApi<{ provider: { isDemo: boolean } }>("/api/diagnose");
  const isLive = modeQuery.data?.provider.isDemo === false;
  const crops = cropsQuery.data?.crops;
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    control,
    handleSubmit,
    watch,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<ScanValues>({
    resolver: zodResolver(scanSchema),
    defaultValues: { cropSlug: defaultCrop ?? "", affectedPart: undefined, photo: undefined },
    mode: "onSubmit",
    reValidateMode: "onChange",
  });

  const cropSlug = watch("cropSlug");
  const selectedCrop = crops?.find((c) => c.slug === cropSlug);
  const errorText = (key?: string) => (key ? (t.scanner.errors[key as ErrorKey] ?? t.errors.VALIDATION_ERROR) : null);

  const onSubmit = async (values: ScanValues) => {
    setSubmitError(null);
    try {
      const upload = await prepareUpload(values.photo);
      const body = new FormData();
      body.set("cropSlug", values.cropSlug);
      body.set("affectedPart", values.affectedPart);
      body.set("image", upload, upload.name);
      const { diagnosis } = await apiFetch<{ diagnosis: { id: string } }>("/api/diagnose", { method: "POST", body });
      router.push(`/diagnosis/${diagnosis.id}`);
      // Keep the analysing state visible while the report route loads.
      await new Promise((resolve) => setTimeout(resolve, 4000));
    } catch (error) {
      if (error instanceof ClientApiError) setSubmitError(t.errors[error.code] ?? t.errors.INTERNAL_ERROR);
      else if ((error as Error).message === "PHOTO_TOO_LARGE_TO_PROCESS") setSubmitError(t.errors.IMAGE_TOO_LARGE);
      else setSubmitError(t.scanner.errors.read);
    }
  };

  const step = (n: number, label: string, done: boolean) => (
    <span
      className={cn(
        "inline-flex size-7 shrink-0 items-center justify-center rounded-full text-sm font-bold transition-colors duration-300",
        done ? "bg-leaf text-white" : "bg-forest-soft text-forest",
      )}
      aria-label={`${n}. ${label}`}
    >
      {n}
    </span>
  );

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className={cn("grid grid-cols-1 overflow-hidden rounded-3xl border border-line bg-white shadow-lift lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]", className)}
    >
      {/* Left: crop and plant part */}
      <div className="flex flex-col gap-6 border-b border-line p-4 sm:p-6 lg:border-r lg:border-b-0 lg:p-8">
        <div>
          <div className="mb-3 flex items-center gap-3">
            {step(1, t.scanner.stepCrop, Boolean(cropSlug))}
            <label htmlFor={ids.crop} className="text-base font-semibold text-ink">
              {t.scanner.cropLabel}
            </label>
          </div>
          <Controller
            control={control}
            name="cropSlug"
            render={({ field }) => (
              <CropSelect
                id={ids.crop}
                crops={crops}
                loading={cropsQuery.status === "loading"}
                value={field.value || undefined}
                onChange={field.onChange}
                invalid={Boolean(errors.cropSlug)}
                describedBy={errors.cropSlug ? ids.cropErr : undefined}
              />
            )}
          />
          {cropsQuery.status === "error" && (
            <p className="mt-2 flex items-center gap-2 text-sm text-destructive" role="alert">
              <AlertTriangle className="size-4" aria-hidden />
              {t.errors[cropsQuery.error.code]}
              <button type="button" onClick={cropsQuery.reload} className="font-semibold underline underline-offset-2">
                {t.common.retry}
              </button>
            </p>
          )}
          {errors.cropSlug && (
            <p id={ids.cropErr} className="mt-2 text-sm font-medium text-destructive" role="alert">
              {errorText(errors.cropSlug.message)}
            </p>
          )}
          {selectedCrop && selectedCrop.diseaseCount === 0 && (
            <p className="mt-3 flex gap-2 rounded-xl bg-sun-soft p-3 text-sm text-[#6b4e05]">
              <Info className="mt-0.5 size-4 shrink-0" aria-hidden />
              {t.scanner.noCoverage(l(selectedCrop.name, selectedCrop.hindiName))}
            </p>
          )}
        </div>

        <div>
          <div className="mb-3 flex items-center gap-3">
            {step(2, t.scanner.stepPart, Boolean(watch("affectedPart")))}
            <span id={ids.part} className="text-base font-semibold text-ink">
              {t.scanner.partLabel}
            </span>
          </div>
          <Controller
            control={control}
            name="affectedPart"
            render={({ field }) => (
              <PartPicker value={field.value} onChange={field.onChange} invalid={Boolean(errors.affectedPart)} labelledBy={ids.part} />
            )}
          />
          {errors.affectedPart && (
            <p className="mt-2 text-sm font-medium text-destructive" role="alert">
              {errorText(errors.affectedPart.message)}
            </p>
          )}
        </div>

        <div className="mt-auto rounded-2xl bg-cream p-4">
          <p className="mb-2 flex items-center gap-2 text-sm font-semibold text-forest">
            <Lightbulb className="size-4 text-[#b8901f]" aria-hidden /> {t.scanner.tipsTitle}
          </p>
          <ul className="space-y-1.5 text-sm text-muted">
            {t.scanner.tips.map((tip) => (
              <li key={tip} className="flex gap-2">
                <span className="mt-2 size-1.5 shrink-0 rounded-full bg-leaf" aria-hidden />
                {tip}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Right: photo and submit */}
      <div className="flex min-w-0 flex-col gap-5 bg-[#fcfcf8] p-4 sm:p-6 lg:p-8">
        <div className="flex items-center gap-3">
          {step(3, t.scanner.stepPhoto, Boolean(watch("photo")))}
          <span id={ids.photo} className="text-base font-semibold text-ink">
            {t.scanner.photoLabel}
          </span>
        </div>
        <Controller
          control={control}
          name="photo"
          render={({ field }) => (
            <PhotoDropzone
              file={field.value}
              scanning={isSubmitting}
              onSelect={(file) => {
                setSubmitError(null);
                setValue("photo", file, { shouldValidate: true });
              }}
              onRemove={() => setValue("photo", undefined as unknown as File, { shouldValidate: false })}
              invalid={Boolean(errors.photo)}
              describedBy={errors.photo ? ids.photoErr : undefined}
            />
          )}
        />
        {errors.photo && (
          <p id={ids.photoErr} className="-mt-2 text-sm font-medium text-destructive" role="alert">
            {errorText(errors.photo.message)}
          </p>
        )}

        <AnimatePresence>{isSubmitting && <AnalyzingStatus />}</AnimatePresence>

        {submitError && (
          <motion.p
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            role="alert"
            className="flex gap-2 rounded-xl border border-[#f1c9c3] bg-[#fdf3f1] p-3 text-sm text-destructive"
          >
            <AlertTriangle className="mt-0.5 size-4 shrink-0" aria-hidden /> {submitError}
          </motion.p>
        )}

        <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
          <ScanLine className="size-5" />
          {isSubmitting ? t.scanner.analyzing : t.scanner.analyze}
        </Button>

        {modeQuery.data && (
          <p className="flex gap-2 text-xs text-muted">
            {isLive ? (
              <Sparkles className="mt-0.5 size-4 shrink-0 text-leaf" aria-hidden />
            ) : (
              <FlaskConical className="mt-0.5 size-4 shrink-0 text-[#b8901f]" aria-hidden />
            )}
            {isLive ? t.scanner.liveNotice : t.scanner.demoNotice}
          </p>
        )}
      </div>
    </form>
  );
}
