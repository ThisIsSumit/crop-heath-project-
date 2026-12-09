"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Camera, ImagePlus, RefreshCw, Trash2, Upload } from "lucide-react";
import { useEffect, useId, useRef, useState, type DragEvent } from "react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/lib/i18n/provider";
import { IMAGE_RULES } from "@/lib/validation/schemas";
import { cn } from "@/lib/utils";

const ACCEPT = [...IMAGE_RULES.acceptedMimeTypes, ...IMAGE_RULES.acceptedExtensions].join(",");

/** Drag and drop / browse / camera picker with an image preview. */
export function PhotoDropzone({
  file,
  onSelect,
  onRemove,
  invalid,
  describedBy,
  scanning,
}: {
  file: File | undefined;
  onSelect: (file: File) => void;
  onRemove: () => void;
  invalid?: boolean;
  describedBy?: string;
  scanning?: boolean;
}) {
  const { t } = useLanguage();
  const inputId = useId();
  const browseRef = useRef<HTMLInputElement>(null);
  const cameraRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);
  const [hasCamera, setHasCamera] = useState(false);

  // Offer the camera button only on touch devices, where `capture` opens the camera.
  useEffect(() => {
    setHasCamera(window.matchMedia("(pointer: coarse)").matches);
  }, []);

  useEffect(() => {
    if (!file) return setPreview(null);
    const url = URL.createObjectURL(file);
    setPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);

  const pick = (list: FileList | null) => {
    const picked = list?.[0];
    if (picked) onSelect(picked);
  };

  const onDrop = (event: DragEvent) => {
    event.preventDefault();
    setDragging(false);
    pick(event.dataTransfer.files);
  };

  const inputs = (
    <>
      <input
        ref={browseRef}
        id={inputId}
        type="file"
        accept={ACCEPT}
        className="sr-only"
        tabIndex={-1}
        aria-hidden
        onChange={(e) => {
          pick(e.target.files);
          e.target.value = "";
        }}
      />
      <input
        ref={cameraRef}
        type="file"
        accept="image/*"
        capture="environment"
        className="sr-only"
        tabIndex={-1}
        aria-hidden
        onChange={(e) => {
          pick(e.target.files);
          e.target.value = "";
        }}
      />
    </>
  );

  return (
    <div>
      {inputs}
      <AnimatePresence mode="wait" initial={false}>
        {preview ? (
          <motion.div
            key="preview"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.35, ease: [0.32, 0.72, 0, 1] }}
            className="relative overflow-hidden rounded-2xl bg-forest-deep"
          >
            {/* eslint-disable-next-line @next/next/no-img-element -- local object URL preview */}
            <img src={preview} alt={t.scanner.previewAlt} className="aspect-[4/3] w-full object-contain" />
            {scanning && (
              // Sweeps with a transform (not `top`) so it never triggers layout on slow phones.
              <motion.div
                aria-hidden
                className="pointer-events-none absolute inset-0"
                initial={{ y: "-25%" }}
                animate={{ y: "100%" }}
                transition={{ duration: 1.6, repeat: Infinity, ease: "linear" }}
              >
                <div className="h-24 bg-gradient-to-b from-transparent via-sun/35 to-transparent" />
              </motion.div>
            )}
            {!scanning && (
              <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-center justify-between gap-2 bg-gradient-to-t from-black/70 to-transparent p-3 pt-10">
                <p className="max-w-[55%] truncate text-sm font-medium text-white" title={file?.name}>
                  {file?.name}
                </p>
                <div className="flex gap-2">
                  <Button type="button" size="sm" variant="outline" className="h-11 sm:h-9" onClick={() => browseRef.current?.click()}>
                    <RefreshCw /> {t.scanner.replace}
                  </Button>
                  <Button type="button" size="icon" variant="outline" className="size-11 sm:size-9" onClick={onRemove} aria-label={t.scanner.remove}>
                    <Trash2 />
                  </Button>
                </div>
              </div>
            )}
          </motion.div>
        ) : (
          <motion.div
            key="empty"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onDragOver={(e) => {
              e.preventDefault();
              setDragging(true);
            }}
            onDragLeave={() => setDragging(false)}
            onDrop={onDrop}
            aria-describedby={describedBy}
            className={cn(
              "flex flex-col items-center justify-center rounded-2xl border-2 border-dashed px-4 py-8 text-center transition-colors duration-300 sm:px-6 sm:py-10 lg:aspect-[4/3] lg:py-0",
              dragging ? "border-leaf bg-leaf-soft" : "border-forest/20 bg-cream",
              invalid && "border-destructive/60 bg-[#fdf3f1]",
            )}
          >
            <span className="mb-3 inline-flex size-14 items-center justify-center rounded-2xl bg-white text-forest shadow-card sm:mb-4 sm:size-16">
              <ImagePlus className="size-7 sm:size-8" aria-hidden />
            </span>
            <p className="hidden text-lg font-semibold text-ink sm:block">{t.scanner.dropTitle}</p>
            <p className="hidden text-sm text-muted sm:block">{t.scanner.dropOr}</p>
            <div className="mt-3 flex w-full flex-col gap-2 min-[400px]:w-auto min-[400px]:flex-row min-[400px]:flex-wrap min-[400px]:justify-center">
              <Button type="button" variant="outline" onClick={() => browseRef.current?.click()}>
                <Upload /> {t.scanner.browse}
              </Button>
              {hasCamera && (
                <Button type="button" variant="secondary" onClick={() => cameraRef.current?.click()}>
                  <Camera /> {t.scanner.camera}
                </Button>
              )}
            </div>
            <p className="mt-4 text-xs text-muted">{t.scanner.formats}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
