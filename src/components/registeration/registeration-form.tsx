"use client";

import React, { useState } from "react";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import axios from "axios";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { poppins } from "@/utils/font";

const CLASS_OPTIONS = [
  "Play Group",
  "Nursery",
  "LKG",
  "UKG",
  "Class I",
  "Class II",
  "Class III",
  "Class IV",
  "Class V",
  "Class VI",
  "Class VII",
  "Class VIII",
  "Class IX",
  "Class X",
  "Class XI",
  "Class XII",
];

const formSchema = z.object({
  classes: z.string().min(1, "Please select a class."),
  name: z.string().min(2, "Please enter student's full name.").max(100),
  dob: z.string().min(1, "Date of birth is required."),
  gender: z.string().min(1, "Please select a gender."),
  fatherName: z.string().min(2, "Please enter father's full name.").max(100),
  motherName: z.string().min(2, "Please enter mother's full name.").max(100),
  phoneNumber: z
    .string()
    .regex(/^\d{10}$/, "Please enter a valid 10-digit mobile number."),
  motherPhoneNumber: z
    .string()
    .optional()
    .refine(
      (val) => !val || /^\d{10}$/.test(val),
      "Please enter a valid 10-digit mobile number."
    ),
  email: z.string().email("Please enter a valid email address."),
  category: z.string().min(1, "Please select a category."),
  lastSchoolName: z.string().optional(),
  referedBy: z.string().optional(),
  consent: z.boolean().refine((val) => val === true, {
    message: "Please provide your consent to submit the enquiry.",
  }),
});

type FormValues = z.infer<typeof formSchema>;

const inputClassName =
  "h-11 rounded-lg border border-gray-200 bg-white text-sm text-[#26184B] placeholder:text-gray-400 focus-visible:ring-2 focus-visible:ring-[#3B2565]/25 focus-visible:border-[#3B2565]";

const RegisterationForm = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      classes: "",
      name: "",
      dob: "",
      gender: "",
      fatherName: "",
      motherName: "",
      phoneNumber: "",
      motherPhoneNumber: "",
      email: "",
      category: "",
      lastSchoolName: "",
      referedBy: "",
      consent: false,
    },
  });

  async function onSubmit(values: FormValues) {
    setIsLoading(true);
    setStatus("idle");
    try {
      await axios.post("/api/registeration", {
        classes: values.classes,
        name: values.name,
        dob: values.dob,
        gender: values.gender,
        fatherName: values.fatherName,
        motherName: values.motherName,
        phoneNumber: values.phoneNumber,
        motherPhoneNumber: values.motherPhoneNumber || "",
        email: values.email,
        category: values.category,
        lastSchoolName: values.lastSchoolName || "",
        referedBy: values.referedBy || "",
      });

      form.reset();
      setStatus("success");
    } catch (error) {
      console.error(error);
      setStatus("error");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <section className="bg-[#F8F5FD] py-12 sm:py-16 lg:py-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-white border border-[#EFEBF7] p-6 sm:p-8 lg:p-10 shadow-[0_20px_60px_rgba(38,24,75,0.06)]">
          <div className="mb-8">
            <h1
              className={`${poppins.className} text-2xl sm:text-3xl font-extrabold text-[#1E1633] tracking-tight`}
            >
              Online Registration Form
            </h1>
            <p className="mt-1.5 text-sm text-[#6B6480]">
              Please fill in accurate student and parent details. Fields marked
              with * are required.
            </p>
          </div>

          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5">
                {/* 1. Class Applying For */}
                <FormField
                  control={form.control}
                  name="classes"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-sm font-semibold text-[#26184B]">
                        Class Applying For{" "}
                        <span className="text-[#E8524A]">*</span>
                      </FormLabel>
                      <Select
                        onValueChange={field.onChange}
                        value={field.value}
                      >
                        <FormControl>
                          <SelectTrigger className={inputClassName}>
                            <SelectValue placeholder="Select Class" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {CLASS_OPTIONS.map((cls) => (
                            <SelectItem key={cls} value={cls}>
                              {cls}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* 2. Student Full Name */}
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-sm font-semibold text-[#26184B]">
                        Student Full Name{" "}
                        <span className="text-[#E8524A]">*</span>
                      </FormLabel>
                      <FormControl>
                        <Input
                          placeholder="Enter student's full name"
                          className={inputClassName}
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* 3. Date of Birth */}
                <FormField
                  control={form.control}
                  name="dob"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-sm font-semibold text-[#26184B]">
                        Date of Birth <span className="text-[#E8524A]">*</span>
                      </FormLabel>
                      <FormControl>
                        <Input
                          type="date"
                          max={new Date().toISOString().split("T")[0]}
                          className={inputClassName}
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* 4. Gender */}
                <FormField
                  control={form.control}
                  name="gender"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-sm font-semibold text-[#26184B]">
                        Gender <span className="text-[#E8524A]">*</span>
                      </FormLabel>
                      <Select
                        onValueChange={field.onChange}
                        value={field.value}
                      >
                        <FormControl>
                          <SelectTrigger className={inputClassName}>
                            <SelectValue placeholder="Select Gender" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="Male">Male</SelectItem>
                          <SelectItem value="Female">Female</SelectItem>
                          <SelectItem value="Other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* 5. Father's Name */}
                <FormField
                  control={form.control}
                  name="fatherName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-sm font-semibold text-[#26184B]">
                        Father&apos;s Name{" "}
                        <span className="text-[#E8524A]">*</span>
                      </FormLabel>
                      <FormControl>
                        <Input
                          placeholder="Enter father's full name"
                          className={inputClassName}
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* 6. Mother's Name */}
                <FormField
                  control={form.control}
                  name="motherName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-sm font-semibold text-[#26184B]">
                        Mother&apos;s Name{" "}
                        <span className="text-[#E8524A]">*</span>
                      </FormLabel>
                      <FormControl>
                        <Input
                          placeholder="Enter mother's full name"
                          className={inputClassName}
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* 7. Father's Mobile Number / WhatsApp */}
                <FormField
                  control={form.control}
                  name="phoneNumber"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-sm font-semibold text-[#26184B]">
                        Father&apos;s Mobile Number / WhatsApp{" "}
                        <span className="text-[#E8524A]">*</span>
                      </FormLabel>
                      <FormControl>
                        <Input
                          type="tel"
                          inputMode="numeric"
                          maxLength={10}
                          placeholder="10-digit mobile number"
                          className={inputClassName}
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* 8. Mother's Mobile Number */}
                <FormField
                  control={form.control}
                  name="motherPhoneNumber"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-sm font-semibold text-[#26184B]">
                        Mother&apos;s Mobile Number
                      </FormLabel>
                      <FormControl>
                        <Input
                          type="tel"
                          inputMode="numeric"
                          maxLength={10}
                          placeholder="10-digit mobile number"
                          className={inputClassName}
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* 9. Email Address */}
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-sm font-semibold text-[#26184B]">
                        Email Address <span className="text-[#E8524A]">*</span>
                      </FormLabel>
                      <FormControl>
                        <Input
                          type="email"
                          placeholder="parent@example.com"
                          className={inputClassName}
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* 10. Category */}
                <FormField
                  control={form.control}
                  name="category"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-sm font-semibold text-[#26184B]">
                        Category <span className="text-[#E8524A]">*</span>
                      </FormLabel>
                      <Select
                        onValueChange={field.onChange}
                        value={field.value}
                      >
                        <FormControl>
                          <SelectTrigger className={inputClassName}>
                            <SelectValue placeholder="Select Category" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="General">General</SelectItem>
                          <SelectItem value="OBC">OBC</SelectItem>
                          <SelectItem value="SC">SC</SelectItem>
                          <SelectItem value="ST">ST</SelectItem>
                          <SelectItem value="EWS">EWS</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* 11. Previous School Name (if applicable) */}
                <FormField
                  control={form.control}
                  name="lastSchoolName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-sm font-semibold text-[#26184B]">
                        Previous School Name (if applicable)
                      </FormLabel>
                      <FormControl>
                        <Input
                          placeholder="Leave blank for Play Group / Nursery"
                          className={inputClassName}
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* 12. Referred By (Optional) */}
                <FormField
                  control={form.control}
                  name="referedBy"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-sm font-semibold text-[#26184B]">
                        Referred By (Optional)
                      </FormLabel>
                      <FormControl>
                        <Input
                          placeholder="Parent / Alumni / Website"
                          className={inputClassName}
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              {/* Consent Checkbox */}
              <FormField
                control={form.control}
                name="consent"
                render={({ field }) => (
                  <FormItem>
                    <div className="rounded-xl border border-gray-200 bg-[#FAF9FC]/60 px-4 py-3.5">
                      <label className="flex items-start gap-3 cursor-pointer">
                        <FormControl>
                          <input
                            type="checkbox"
                            checked={field.value}
                            onChange={(e) => field.onChange(e.target.checked)}
                            className="mt-0.5 h-4 w-4 shrink-0 rounded border-gray-300 text-[#34235C] accent-[#34235C] focus:ring-[#3B2565]"
                          />
                        </FormControl>
                        <span className="text-xs sm:text-[13px] leading-relaxed text-[#463F5C]">
                          I consent to Beershiva Public School, Chaukhutia
                          collecting and using the information submitted in this
                          form solely to process my admission enquiry and
                          contact me regarding admissions.
                        </span>
                      </label>
                    </div>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {status === "success" && (
                <p className="rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-3 text-sm text-emerald-700 font-medium">
                  Registration enquiry submitted successfully. We will contact
                  you shortly.
                </p>
              )}
              {status === "error" && (
                <p className="rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-sm text-[#C93636] font-medium">
                  Something went wrong while submitting the form. Please try
                  again.
                </p>
              )}

              <div className="pt-1">
                <Button
                  type="submit"
                  disabled={isLoading}
                  className="rounded-full bg-[#34235C] hover:bg-[#251748] text-white font-bold text-xs uppercase tracking-wider px-8 py-3 h-auto shadow-md shadow-[#34235C]/20"
                >
                  {isLoading ? "Submitting..." : "Submit Registration"}
                </Button>
              </div>
            </form>
          </Form>
        </div>
      </div>
    </section>
  );
};

export default RegisterationForm;
