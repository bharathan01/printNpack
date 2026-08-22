"use client";

import { useRef, useState } from "react";
import { ImagePlus, X } from "lucide-react";

interface ImageUploaderProps {
  label: string;
  onChange: (files: File[]) => void;
}

export default function ImageUploader({ label, onChange }: ImageUploaderProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [files, setFiles] = useState<File[]>([]);

  const addFiles = (fileList: FileList | null) => {
    if (!fileList) return;
    const nextFiles = [...files, ...Array.from(fileList).filter((file) => file.type.startsWith("image/"))];
    setFiles(nextFiles);
    onChange(nextFiles);
  };

  const removeFile = (index: number) => {
    const nextFiles = files.filter((_, fileIndex) => fileIndex !== index);
    setFiles(nextFiles);
    onChange(nextFiles);
  };

  return (
    <div>
      <p className="mb-2 text-sm font-medium text-brand-green">{label}</p>
      <div
        className="cursor-pointer rounded-xl border border-dashed border-brand-border bg-brand-beige/20 p-6 text-center transition-colors hover:bg-brand-beige/40"
        onClick={() => inputRef.current?.click()}
        onDragOver={(event) => event.preventDefault()}
        onDrop={(event) => { event.preventDefault(); addFiles(event.dataTransfer.files); }}
        role="button"
        tabIndex={0}
      >
        <ImagePlus className="mx-auto size-6 text-brand-muted-green" />
        <p className="mt-2 text-sm font-medium text-brand-green">Drag and drop images here</p>
        <p className="mt-1 text-xs text-brand-muted-green">or click to select multiple image files</p>
        <input accept="image/*" className="sr-only" multiple onChange={(event) => addFiles(event.target.files)} ref={inputRef} type="file" />
      </div>
      {files.length > 0 && <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">{files.map((file, index) => <div className="relative overflow-hidden rounded-lg border border-brand-border/30" key={`${file.name}-${index}`}><img alt={file.name} className="aspect-square w-full object-cover" src={URL.createObjectURL(file)} /><button aria-label={`Remove ${file.name}`} className="absolute right-1 top-1 rounded bg-brand-white p-1 text-brand-green shadow-sm" onClick={() => removeFile(index)} type="button"><X className="size-3.5" /></button></div>)}</div>}
    </div>
  );
}
