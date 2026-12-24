"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useForm, useFieldArray, Controller } from "react-hook-form";
import { Plus, X, UploadCloud, Loader2, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { toast } from "react-toastify";
import {
  useApplyProviderMutation,
  useGetCategoriesQuery,
  useUploadFileMutation,
} from "@/lib/redux/api";
import { getMutationError } from "@/lib/utils";

export type ProviderApplyPayload = {
  categoryId: string;
  bio: string;
  skills: string[];
  experienceYears: number;
  hourlyRate: number;
  city: string;
  address: string;
  nidNumber: string;
  nidImageUrl: string;
  certificateUrl?: string;
};

type FormValues = {
  categoryId: string;
  bio: string;
  skills: { value: string }[];
  experienceYears: number;
  hourlyRate: number;
  city: string;
  address: string;
  nidNumber: string;
  nidImageUrl: string;
  certificateUrl?: string;
};

type UploadedFile = {
  url: string;
  name: string;
  size: number;
  preview: string;
};

function FileUploadField({
  label,
  hint,
  required,
  accept,
  fieldValue,
  onUpload,
  onRemove,
  error,
}: {
  label: string;
  hint?: string;
  required?: boolean;
  accept: string;
  fieldValue?: UploadedFile;
  onUpload: (file: File) => Promise<void>;
  onRemove: () => void;
  error?: string;
}) {
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setUploadError("Please upload an image file");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setUploadError("File must be under 5MB");
      return;
    }
    setUploadError(null);
    setUploading(true);
    try {
      await onUpload(file);
    } catch {
      setUploadError("Upload failed. Please try again.");
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  };

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <Label>
          {label} {required && <span className="text-destructive">*</span>}
        </Label>
        {hint && <span className="text-xs text-muted-foreground">{hint}</span>}
      </div>

      {fieldValue ? (
        <div className="flex items-center gap-3 rounded-lg border border-border/70 bg-muted/30 p-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={fieldValue.preview}
            alt={fieldValue.name}
            className="h-14 w-14 rounded-md border border-border/60 object-cover"
          />
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium">{fieldValue.name}</p>
            <p className="text-xs text-muted-foreground">
              {(fieldValue.size / 1024).toFixed(0)} KB · Uploaded
            </p>
          </div>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={onRemove}
            aria-label="Remove file"
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          disabled={uploading}
          className="flex w-full items-center justify-center gap-2 rounded-lg border border-dashed border-border bg-muted/20 px-4 py-6 text-sm text-muted-foreground transition-colors hover:border-primary/40 hover:bg-primary/5 hover:text-foreground disabled:cursor-not-allowed disabled:opacity-60"
        >
          {uploading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" /> Uploading...
            </>
          ) : (
            <>
              <UploadCloud className="h-4 w-4" /> Click to upload
            </>
          )}
        </button>
      )}

      <input
        ref={inputRef}
        type="file"
        accept={accept}
        className="hidden"
        onChange={handleChange}
      />

      {(error || uploadError) && (
        <p className="text-xs text-destructive">{uploadError ?? error}</p>
      )}
    </div>
  );
}

export default function ProviderApplyForm() {
  const router = useRouter();
  const [uploadFile] = useUploadFileMutation();
  const [applyProvider, { isLoading: submitting }] = useApplyProviderMutation();
  const { data: catData, isLoading: catLoading } = useGetCategoriesQuery();
  const categories = catData?.data ?? [];

  const {
    register,
    control,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<FormValues>({
    defaultValues: {
      categoryId: "",
      bio: "",
      skills: [{ value: "" }],
      experienceYears: 0,
      hourlyRate: 0,
      city: "",
      address: "",
      nidNumber: "",
      nidImageUrl: "",
      certificateUrl: "",
    },
  });

  const {
    fields: skillFields,
    append: addSkill,
    remove: removeSkill,
  } = useFieldArray({ control, name: "skills" });

  const [nidFile, setNidFile] = useState<UploadedFile>();
  const [certFile, setCertFile] = useState<UploadedFile>();

  const nidImageUrl = watch("nidImageUrl");

  useEffect(() => {
    if (!nidImageUrl) setNidFile(undefined);
  }, [nidImageUrl]);

  const handleUpload = async (file: File): Promise<string> => {
    const fd = new FormData();
    fd.append("file", file);
    const res = await uploadFile(fd).unwrap();
    return res.data.url;
  };

  const onUploadNid = async (file: File) => {
    const url = await handleUpload(file);
    setValue("nidImageUrl", url, { shouldValidate: true });
    setNidFile({
      url,
      name: file.name,
      size: file.size,
      preview: URL.createObjectURL(file),
    });
  };

  const onUploadCert = async (file: File) => {
    const url = await handleUpload(file);
    setValue("certificateUrl", url);
    setCertFile({
      url,
      name: file.name,
      size: file.size,
      preview: URL.createObjectURL(file),
    });
  };

  const onSubmit = async (values: FormValues) => {
    const cleanSkills = values.skills
      .map((s) => s.value.trim())
      .filter(Boolean);

    if (cleanSkills.length === 0) {
      toast.error("Please add at least one skill");
      return;
    }

    const payload: ProviderApplyPayload = {
      categoryId: values.categoryId,
      bio: values.bio.trim(),
      skills: cleanSkills,
      experienceYears: Number(values.experienceYears),
      hourlyRate: Number(values.hourlyRate),
      city: values.city.trim(),
      address: values.address.trim(),
      nidNumber: values.nidNumber.trim(),
      nidImageUrl: values.nidImageUrl,
      certificateUrl: values.certificateUrl || undefined,
    };

    try {
      await applyProvider(payload).unwrap();
      toast.success("Application submitted! We'll review it within 24 hours.");
      router.push("/dashboard/customer");
    } catch (err) {
      toast.error(getMutationError(err));
    }
  };

  const NO_CATEGORY = "__none__";

  return (
    <Card className="border-border/70 bg-card/80 shadow-xl backdrop-blur-sm">
      <CardHeader>
        <CardTitle className="text-xl">Provider application</CardTitle>
        <CardDescription>
          All fields marked with <span className="text-destructive">*</span> are
          required.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-6"
          noValidate
        >
          {/* ---------- Category ---------- */}
          <div className="space-y-2">
            <Label htmlFor="categoryId">
              Service category <span className="text-destructive">*</span>
            </Label>
            <Controller
              control={control}
              name="categoryId"
              rules={{ required: "Category is required" }}
              render={({ field }) => (
                <Select
                  value={field.value || NO_CATEGORY}
                  onValueChange={(v) =>
                    field.onChange(v === NO_CATEGORY ? "" : v)
                  }
                  disabled={catLoading}
                >
                  <SelectTrigger
                    id="categoryId"
                    aria-invalid={!!errors.categoryId}
                  >
                    <SelectValue placeholder="Select the type of service you offer">
                      {(() => {
                        const selected = categories.find(
                          (c) => c._id === field.value,
                        );
                        if (!selected) return null;
                        return (
                          <>
                            {selected.icon && (
                              <span className="mr-1.5">{selected.icon}</span>
                            )}
                            {selected.name}
                          </>
                        );
                      })()}
                    </SelectValue>
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((c) => (
                      <SelectItem key={c._id} value={c._id}>
                        {c.icon && <span className="mr-1.5">{c.icon}</span>}
                        {c.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
            />
            {errors.categoryId && (
              <p className="text-xs text-destructive">
                {errors.categoryId.message}
              </p>
            )}
          </div>

          {/* ---------- Bio ---------- */}
          <div className="space-y-2">
            <Label htmlFor="bio">
              Short bio <span className="text-destructive">*</span>
            </Label>
            <Textarea
              id="bio"
              rows={4}
              placeholder="Tell customers about your experience, specializations, and what makes you reliable..."
              aria-invalid={!!errors.bio}
              {...register("bio", {
                required: "Bio is required",
                maxLength: { value: 1000, message: "Maximum 1000 characters" },
              })}
            />
            {errors.bio && (
              <p className="text-xs text-destructive">{errors.bio.message}</p>
            )}
          </div>

          {/* ---------- Skills ---------- */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label>
                Skills <span className="text-destructive">*</span>
              </Label>
              <span className="text-xs text-muted-foreground">
                e.g. plumbing, pipe-fitting, water-heater
              </span>
            </div>

            {skillFields.map((field, idx) => (
              <div key={field.id} className="flex gap-2">
                <Input
                  placeholder={idx === 0 ? "plumbing" : "another skill"}
                  aria-invalid={!!errors.skills?.[idx]?.value}
                  {...register(`skills.${idx}.value` as const, {
                    required:
                      idx === 0 ? "At least one skill is required" : false,
                  })}
                />
                {skillFields.length > 1 && (
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    onClick={() => removeSkill(idx)}
                    aria-label="Remove skill"
                  >
                    <X className="h-4 w-4" />
                  </Button>
                )}
              </div>
            ))}

            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => addSkill({ value: "" })}
            >
              <Plus className="mr-1.5 h-3.5 w-3.5" />
              Add skill
            </Button>

            {errors.skills && (
              <p className="text-xs text-destructive">
                {errors.skills.message ?? "Please enter at least one skill"}
              </p>
            )}
          </div>

          {/* ---------- Numeric fields ---------- */}
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="experienceYears">
                Experience (years) <span className="text-destructive">*</span>
              </Label>
              <Input
                id="experienceYears"
                type="number"
                min={0}
                max={80}
                aria-invalid={!!errors.experienceYears}
                {...register("experienceYears", {
                  valueAsNumber: true,
                  required: "Experience is required",
                  min: { value: 0, message: "Must be at least 0" },
                  max: { value: 80, message: "Must be at most 80" },
                })}
              />
              {errors.experienceYears && (
                <p className="text-xs text-destructive">
                  {errors.experienceYears.message}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="hourlyRate">
                Hourly rate (BDT) <span className="text-destructive">*</span>
              </Label>
              <Input
                id="hourlyRate"
                type="number"
                min={0}
                placeholder="450"
                aria-invalid={!!errors.hourlyRate}
                {...register("hourlyRate", {
                  valueAsNumber: true,
                  required: "Hourly rate is required",
                  min: { value: 0, message: "Cannot be negative" },
                })}
              />
              {errors.hourlyRate && (
                <p className="text-xs text-destructive">
                  {errors.hourlyRate.message}
                </p>
              )}
            </div>
          </div>

          {/* ---------- City + Address ---------- */}
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="city">
                City <span className="text-destructive">*</span>
              </Label>
              <Input
                id="city"
                placeholder="Dhaka"
                aria-invalid={!!errors.city}
                {...register("city", {
                  required: "City is required",
                  minLength: { value: 2, message: "Too short" },
                  maxLength: { value: 80, message: "Too long" },
                })}
              />
              {errors.city && (
                <p className="text-xs text-destructive">
                  {errors.city.message}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="address">
                Address <span className="text-destructive">*</span>
              </Label>
              <Input
                id="address"
                placeholder="House 12, Road 5, Dhanmondi"
                aria-invalid={!!errors.address}
                {...register("address", {
                  required: "Address is required",
                  maxLength: { value: 300, message: "Too long" },
                })}
              />
              {errors.address && (
                <p className="text-xs text-destructive">
                  {errors.address.message}
                </p>
              )}
            </div>
          </div>

          {/* ---------- NID ---------- */}
          <div className="space-y-2">
            <Label htmlFor="nidNumber">
              NID number <span className="text-destructive">*</span>
            </Label>
            <Input
              id="nidNumber"
              placeholder="1995123456789"
              aria-invalid={!!errors.nidNumber}
              {...register("nidNumber", {
                required: "NID number is required",
                minLength: {
                  value: 5,
                  message: "NID must be at least 5 characters",
                },
                maxLength: {
                  value: 30,
                  message: "NID must be under 30 characters",
                },
              })}
            />
            {errors.nidNumber && (
              <p className="text-xs text-destructive">
                {errors.nidNumber.message}
              </p>
            )}
          </div>

          {/* ---------- NID image upload ---------- */}
          <FileUploadField
            label="NID image"
            hint="JPG / PNG, max 5MB"
            required
            accept="image/*"
            fieldValue={nidFile}
            onUpload={onUploadNid}
            onRemove={() => {
              setNidFile(undefined);
              setValue("nidImageUrl", "", { shouldValidate: true });
            }}
            error={errors.nidImageUrl?.message}
          />
          <input
            type="hidden"
            {...register("nidImageUrl", {
              required: "Please upload your NID image",
            })}
          />

          {/* ---------- Certificate upload (optional) ---------- */}
          <FileUploadField
            label="Certificate (optional)"
            hint="JPG / PNG / PDF, max 10MB"
            accept="image/*,application/pdf"
            fieldValue={certFile}
            onUpload={onUploadCert}
            onRemove={() => {
              setCertFile(undefined);
              setValue("certificateUrl", "");
            }}
          />

          {/* ---------- Submit ---------- */}
          <Button type="submit" className="w-full" disabled={submitting}>
            {submitting ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Submitting application...
              </>
            ) : (
              <>
                <Check className="mr-2 h-4 w-4" />
                Submit application
              </>
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
