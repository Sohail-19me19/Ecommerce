"use client";
import React, { useState } from "react";
import { SignUpInput, SignUpSchema } from "@/db/controllers";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import Link from "next/link";
import Image from "next/image";
import { googleSignInAction, signUpAction } from "@/libs";
import { App, Form, Input } from "antd";
import {
  LockOutlined,
  LoginOutlined,
  MailOutlined,
  UserOutlined,
} from "@ant-design/icons";
import { useRouter } from "next/navigation";

const SignUpPage = () => {
  const [authError, setAuthError] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const { message } = App.useApp();

  const router = useRouter();

  const {
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
  } = useForm<SignUpInput>({
    resolver: zodResolver(SignUpSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
    },
    mode: "onChange",
  });

  const onSubmit = handleSubmit(async (data) => {
    try {
      await signUpAction(data);
      message.success(
        "👍Congrats Your Account has been created successfully! ",
      );
      router.push("/");
    } catch (err: any) {
      const cleanMessage =
        err?.message?.split("Read more")[0].trim() || "Something went wrong!";
      message.error(cleanMessage);
      setAuthError(true);
    }
  });

  const handleGoogleLogin = () => {
    setGoogleLoading(true);
    googleSignInAction();
  };

  return (
    <div className="w-full max-w-md rounded-md bg-white px-6 py-5 shadow-md sm:px-8 md:px-10">
      <h2 className="text-sm font-semibold text-gray-500 sm:text-base">
        Please Enter your details
      </h2>
      <h1 className="text-xl font-bold text-gray-800 sm:text-2xl">Create Account</h1>
      <Form onFinish={onSubmit} className="mt-5">
        <Controller
          name="name"
          control={control}
          render={({ field }) => (
            <Input
              {...field}
              prefix={<UserOutlined className="mr-2 opacity-50" />}
              placeholder="Username"
              className={`w-full rounded-md border p-2.5 ring-0 ${
                errors.name
                  ? "border-red-500 focus:border-red-500"
                  : "border-neutral-300 focus:border-blue-500"
              }`}
            />
          )}
        />
        <p className="h-5 text-sm text-red-500">{errors.name?.message}</p>

        <Controller
          name="email"
          control={control}
          render={({ field }) => (
            <Input
              {...field}
              prefix={<MailOutlined className="mr-2 opacity-50" />}
              placeholder="Email"
              className={`w-full rounded-md border p-2.5 ring-0 ${
                authError || errors.email
                  ? "border-red-500 focus:border-red-500"
                  : "border-neutral-300 focus:border-blue-500"
              }`}
              onFocus={() => setAuthError(false)}
            />
          )}
        />
        <p className="h-5 text-sm text-red-500">
          {errors.email?.message || (authError && "Invalid email!")}
        </p>

        <Controller
          name="password"
          control={control}
          render={({ field }) => (
            <Input.Password
              {...field}
              prefix={<LockOutlined className="mr-2 opacity-50" />}
              placeholder="Password"
              className={`w-full rounded-md border p-2.5 ring-0 ${
                errors.password
                  ? "border-red-500 focus:border-red-500"
                  : "border-neutral-300 focus:border-blue-500"
              }`}
            />
          )}
        />
        <p className="h-5 text-sm text-red-500">{errors.password?.message}</p>
        <button
          className="w-full cursor-pointer rounded-md bg-blue-500 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-600 sm:text-base"
          type="submit"
        >
          {isSubmitting ? (
            <div className="mx-auto h-6 w-6 animate-spin rounded-full border-2 border-neutral-400 border-r-neutral-100" />
          ) : (
            <span className="flex items-center justify-center gap-2">
              <LoginOutlined className="text-lg font-bold" />
              SignUp
            </span>
          )}
        </button>

        <div className="my-4 flex items-center">
          <div className="flex-grow border-t border-gray-300"></div>
          <span className="mx-2 text-sm text-gray-500">OR</span>
          <div className="flex-grow border-t border-gray-300"></div>
        </div>

        <button
          disabled={googleLoading}
          type="button"
          className="flex w-full cursor-pointer items-center justify-center rounded-md border border-neutral-300 py-2 text-sm transition-colors hover:bg-gray-50 sm:py-2.5 sm:text-base"
          onClick={handleGoogleLogin}
        >
          {googleLoading ? (
            <div className="h-[30px] w-[30px] animate-spin rounded-full border-2 border-neutral-400 border-r-neutral-100" />
          ) : (
            <>
              <Image
                src="/images/google.png"
                alt="Google Logo"
                width={30}
                height={30}
                className="h-6 w-6 sm:h-7 sm:w-7"
              />
              <span className="ml-2 text-sm sm:text-base">Sign in with Google</span>
            </>
          )}
        </button>
      </Form>
      <Link
        href="/sign-in"
        className="mt-4 flex items-center justify-center gap-1 text-sm sm:text-base"
      >
        <span>Already have an account?</span>
        <span className="underline">SignIn</span>
      </Link>
    </div>
  );
};

export default SignUpPage;
