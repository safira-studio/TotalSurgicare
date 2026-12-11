"use client";
import { useId, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  INSURANCE_OPTIONS,
  LEAD_CITIES,
  leadSchema,
  type Lead,
} from "@/lib/leadSchema";
import { trackLead } from "@/lib/track";
import { cn } from "@/lib/utils";

const PROCEDURES = [
  "Piles",
  "Fissure",
  "Fistula",
  "Hernia",
  "Gallbladder stones",
  "Circumcision",
  "Varicose veins",
  "Kidney stone",
  "Prostate",
  "Lipoma or cyst",
  "Gynecomastia",
  "Gynaecology",
  "Cataract",
  "Cardiology",
  "Orthopaedic",
  "Diagnostics",
  "Post-surgery or elderly care",
  "Other",
];

const FOCUS =
  "focus:ring-2 focus:ring-clinic-secondary focus-visible:ring-clinic-secondary";
const SELECT =
  "flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-gray-900";

interface AppointmentProps {
  parentClass?: string;
  colorClass?: string;
  buttonClass?: string;
  formClass?: string;
}

const FieldError = ({ message }: { message?: string }) =>
  message ? (
    <p className="text-red-600 text-xs mt-1" role="alert">
      {message}
    </p>
  ) : null;

export default function AppointmentForm({
  parentClass = "",
  colorClass = "",
  buttonClass = "",
  formClass = "",
}: AppointmentProps) {
  const [submitted, setSubmitted] = useState(false);
  const [failed, setFailed] = useState(false);
  // The homepage renders this form twice, so field ids must be unique.
  const id = useId();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    watch,
    reset,
  } = useForm<Lead>({ resolver: zodResolver(leadSchema) });

  const city = watch("city");
  const fieldClass = cn(FOCUS, colorClass);
  const selectClass = cn(SELECT, FOCUS, colorClass);

  const onSubmit = async (lead: Lead) => {
    setFailed(false);
    try {
      const res = await fetch("/api/book", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(lead),
      });

      if (!res.ok) throw new Error(`Booking failed with ${res.status}`);

      trackLead("form");
      setSubmitted(true);
    } catch (error) {
      console.error("Booking error:", error);
      setFailed(true);
    }
  };

  return (
    <div
      className={cn(
        "w-full p-8 bg-white/95 backdrop-blur-sm shadow-xl rounded-xl",
        parentClass
      )}
    >
      {submitted ? (
        <div className="text-center space-y-5" role="status">
          <p className="text-xl font-onest text-gray-900">
            Thank you. A doctor will call you within 2 hours (calls until 8
            pm).
          </p>
          <Button
            className="border-clinic-secondary text-clinic-secondary hover:bg-clinic-secondary hover:text-white"
            variant="outline"
            onClick={() => {
              setSubmitted(false);
              reset();
            }}
          >
            Send another enquiry
          </Button>
        </div>
      ) : (
        <>
          <h3 className="text-xl font-onest mb-6 text-gray-900">
            Talk to a doctor
          </h3>

          <form
            noValidate
            className={cn("space-y-3", formClass)}
            onSubmit={handleSubmit(onSubmit)}
          >
            <div className="space-y-1">
              <Label className="text-sm font-medium" htmlFor={`${id}name`}>
                Name
              </Label>
              <Input
                autoComplete="name"
                className={fieldClass}
                id={`${id}name`}
                placeholder="Your full name"
                {...register("name")}
              />
              <FieldError message={errors.name?.message} />
            </div>

            <div className="space-y-1">
              <Label className="text-sm font-medium" htmlFor={`${id}phone`}>
                Phone
              </Label>
              <Input
                autoComplete="tel"
                className={fieldClass}
                id={`${id}phone`}
                inputMode="tel"
                placeholder="Your phone number"
                type="tel"
                {...register("phone")}
              />
              <FieldError message={errors.phone?.message} />
            </div>

            <div className="space-y-1">
              <Label className="text-sm font-medium" htmlFor={`${id}city`}>
                City
              </Label>
              <select
                className={selectClass}
                defaultValue=""
                id={`${id}city`}
                {...register("city")}
              >
                <option disabled value="">
                  Select your city
                </option>
                {LEAD_CITIES.map((option) => (
                  <option key={option}>{option}</option>
                ))}
              </select>
              <FieldError message={errors.city?.message} />
            </div>

            {city === "Other" && (
              <div className="space-y-1">
                <Label
                  className="text-sm font-medium"
                  htmlFor={`${id}otherCity`}
                >
                  Your city
                </Label>
                <Input
                  className={fieldClass}
                  id={`${id}otherCity`}
                  {...register("otherCity")}
                />
                <FieldError message={errors.otherCity?.message} />
              </div>
            )}

            <div className="space-y-1">
              <Label
                className="text-sm font-medium"
                htmlFor={`${id}procedure`}
              >
                Procedure
              </Label>
              <select
                className={selectClass}
                defaultValue=""
                id={`${id}procedure`}
                {...register("procedure")}
              >
                <option disabled value="">
                  Select a procedure
                </option>
                {PROCEDURES.map((option) => (
                  <option key={option}>{option}</option>
                ))}
              </select>
              <FieldError message={errors.procedure?.message} />
            </div>

            <div className="space-y-1">
              <Label
                className="text-sm font-medium"
                htmlFor={`${id}insurance`}
              >
                Do you have insurance?
              </Label>
              <select
                className={selectClass}
                defaultValue=""
                id={`${id}insurance`}
                {...register("insurance")}
              >
                <option disabled value="">
                  Select
                </option>
                {INSURANCE_OPTIONS.map((option) => (
                  <option key={option}>{option}</option>
                ))}
              </select>
              <FieldError message={errors.insurance?.message} />
            </div>

            <div className="space-y-1">
              <Label className="text-sm font-medium" htmlFor={`${id}email`}>
                Email (optional)
              </Label>
              <Input
                autoComplete="email"
                className={fieldClass}
                id={`${id}email`}
                placeholder="Your email address"
                type="email"
                {...register("email")}
              />
              <FieldError message={errors.email?.message} />
            </div>

            <FieldError
              message={
                failed
                  ? "We could not send your enquiry. Please call +91 96655 51711."
                  : undefined
              }
            />

            <Button
              className={cn(
                "w-full bg-clinic-secondary hover:bg-clinic-secondaryDark text-white",
                buttonClass
              )}
              disabled={isSubmitting}
              type="submit"
            >
              {isSubmitting ? "Sending..." : "Request a call"}
            </Button>
          </form>
        </>
      )}
    </div>
  );
}
