"use client";
import React, { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "../ui/textarea";
import Image from "next/image";
import axios from "axios";

const formSchema = z.object({
  firstName: z.string().min(2).max(50),
  lastName: z.string().min(2).max(50),
  email: z.string().min(2).max(50),
  phone: z.string().min(10).max(10),
  subject: z.string(),
  message: z.string(),
});

const ContactUsForm = () => {
  const [isLoading, setIsLoading] = useState(false);
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
    },
  });

  // 2. Define a submit handler.
  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    try {
      const resp = await axios.post("/api/contact-us", {
        firstName: values.firstName,
        lastName: values.lastName,
        email: values.email,
        phone: values.phone,
        subject: values.subject,
        message: values.message,
      });

      form.reset();
      setIsLoading(false);
    } catch (error) {
      console.log(error);
      setIsLoading(false);
      form.reset();
    }
    console.log("Submited");
  }

  return (
    <div className="p-5 sm:p-8 lg:p-10 relative">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FormField
              control={form.control}
              name="firstName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-[#26184B] font-semibold">
                    First Name
                  </FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Enter your First Name"
                      className="w-full h-11 rounded-xl border-[#E5DDF7] focus-visible:ring-[#3B2565]"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="lastName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-[#26184B] font-semibold">
                    Last Name
                  </FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Enter your Last Name"
                      className="h-11 rounded-xl border-[#E5DDF7] focus-visible:ring-[#3B2565]"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-[#26184B] font-semibold">
                    Email
                  </FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Enter Your Email"
                      className="h-11 rounded-xl border-[#E5DDF7] focus-visible:ring-[#3B2565]"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="phone"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-[#26184B] font-semibold">
                    Phone
                  </FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Enter your Phone"
                      className="h-11 rounded-xl border-[#E5DDF7] focus-visible:ring-[#3B2565]"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
          <FormField
            control={form.control}
            name="subject"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-[#26184B] font-semibold">
                  Subject
                </FormLabel>
                <FormControl>
                  <Input
                    placeholder="Enter Subject"
                    className="h-11 rounded-xl border-[#E5DDF7] focus-visible:ring-[#3B2565]"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="message"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-[#26184B] font-semibold">
                  Message
                </FormLabel>
                <FormControl>
                  <Textarea
                    placeholder="Tell us a little bit about yourself"
                    className="resize-none min-h-[110px] rounded-xl border-[#E5DDF7] focus-visible:ring-[#3B2565]"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <div className="pt-2">
            <Button
              type="submit"
              disabled={isLoading}
              className="rounded-full bg-[#34235C] hover:bg-[#251748] text-white font-bold text-xs uppercase tracking-wider px-8 py-3 h-auto shadow-md shadow-[#34235C]/20"
            >
              Submit
            </Button>
          </div>
        </form>
      </Form>
      <div className="pointer-events-none hidden sm:block absolute bottom-0 right-4 opacity-80">
        <Image
          src={"/assets/image/letter_send 1.png"}
          alt="Contact us"
          width={150}
          height={150}
        />
      </div>
    </div>
  );
};

export default ContactUsForm;
