"use client";

import {
  useGetUserAddress,
  useSaveAddress,
  useDeleteAddress,
  AddressInput,
  AddressSchema,
} from "@/api/address";

import { zodResolver } from "@hookform/resolvers/zod";
import { App, Button, Input, Select } from "antd";
import { useEffect } from "react";
import { Controller, useForm } from "react-hook-form";

const ChangeAddress = () => {
  const { message } = App.useApp();

  const { data: address, isLoading } = useGetUserAddress();
  const { mutateAsync: saveAddress, isPending: isSaving } = useSaveAddress();
  const { mutateAsync: deleteAddress, isPending: isDeleting } =
    useDeleteAddress();

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<AddressInput>({
    resolver: zodResolver(AddressSchema),
    defaultValues: {
      fullName: "",
      phone: "",
      line1: "",
      line2: "",
      city: "",
      state: "",
      postalCode: "",
      country: "US",
    },
  });

  useEffect(() => {
    if (address) {
      reset({
        fullName: address.fullName,
        phone: address.phone,
        line1: address.line1,
        line2: address.line2 || "",
        city: address.city,
        state: address.state,
        postalCode: address.postalCode,
        country: address.country,
      });
    }
  }, [address, reset]);

  const onSubmit = async (data: AddressInput) => {
    try {
      await saveAddress(data);
      message.success("Address saved successfully!");
    } catch (error: any) {
      message.error(error.message || "Failed to save address");
    }
  };

  const handleDelete = async () => {
    try {
      await deleteAddress();
      reset({
        fullName: "",
        phone: "",
        line1: "",
        line2: "",
        city: "",
        state: "",
        postalCode: "",
        country: "US",
      });
      message.success("Address deleted successfully!");
    } catch (error: any) {
      message.error(error.message || "Failed to delete address");
    }
  };

  if (isLoading) {
    return <div className="flex justify-center py-10">Loading address...</div>;
  }

  return (
    <div className="mx-auto max-w-2xl">
      <h2 className="mb-6 text-2xl font-bold">Shipping Address</h2>
      <p className="mb-6 text-gray-600">
        Save your address to auto-fill checkout forms and speed up your
        purchases.
      </p>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* Full Name */}
        <div>
          <label className="mb-2 block text-sm font-medium">
            Full Name <span className="text-red-500">*</span>
          </label>
          <Controller
            name="fullName"
            control={control}
            render={({ field }) => (
              <Input
                {...field}
                size="large"
                placeholder="John Doe"
                status={errors.fullName ? "error" : ""}
              />
            )}
          />
          {errors.fullName && (
            <p className="mt-1 text-sm text-red-500">
              {errors.fullName.message}
            </p>
          )}
        </div>

        {/* Phone Number */}
        <div>
          <label className="mb-2 block text-sm font-medium">
            Phone Number <span className="text-red-500">*</span>
          </label>
          <Controller
            name="phone"
            control={control}
            render={({ field }) => (
              <Input
                {...field}
                size="large"
                placeholder="+1 (555) 123-4567"
                status={errors.phone ? "error" : ""}
              />
            )}
          />
          {errors.phone && (
            <p className="mt-1 text-sm text-red-500">{errors.phone.message}</p>
          )}
        </div>

        {/* Street Address */}
        <div>
          <label className="mb-2 block text-sm font-medium">
            Street Address <span className="text-red-500">*</span>
          </label>
          <Controller
            name="line1"
            control={control}
            render={({ field }) => (
              <Input
                {...field}
                size="large"
                placeholder="123 Main Street"
                status={errors.line1 ? "error" : ""}
              />
            )}
          />
          {errors.line1 && (
            <p className="mt-1 text-sm text-red-500">{errors.line1.message}</p>
          )}
        </div>

        {/* Apartment/Suite */}
        <div>
          <label className="mb-2 block text-sm font-medium">
            Apartment, suite, etc. (optional)
          </label>
          <Controller
            name="line2"
            control={control}
            render={({ field }) => (
              <Input
                {...field}
                size="large"
                placeholder="Apt 4B"
                status={errors.line2 ? "error" : ""}
              />
            )}
          />
          {errors.line2 && (
            <p className="mt-1 text-sm text-red-500">{errors.line2.message}</p>
          )}
        </div>

        {/* City and State */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="mb-2 block text-sm font-medium">
              City <span className="text-red-500">*</span>
            </label>
            <Controller
              name="city"
              control={control}
              render={({ field }) => (
                <Input
                  {...field}
                  size="large"
                  placeholder="New York"
                  status={errors.city ? "error" : ""}
                />
              )}
            />
            {errors.city && (
              <p className="mt-1 text-sm text-red-500">{errors.city.message}</p>
            )}
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">
              State <span className="text-red-500">*</span>
            </label>
            <Controller
              name="state"
              control={control}
              render={({ field }) => (
                <Input
                  {...field}
                  size="large"
                  placeholder="NY"
                  status={errors.state ? "error" : ""}
                />
              )}
            />
            {errors.state && (
              <p className="mt-1 text-sm text-red-500">
                {errors.state.message}
              </p>
            )}
          </div>
        </div>

        {/* Postal Code and Country */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="mb-2 block text-sm font-medium">
              Postal Code <span className="text-red-500">*</span>
            </label>
            <Controller
              name="postalCode"
              control={control}
              render={({ field }) => (
                <Input
                  {...field}
                  size="large"
                  placeholder="10001"
                  status={errors.postalCode ? "error" : ""}
                />
              )}
            />
            {errors.postalCode && (
              <p className="mt-1 text-sm text-red-500">
                {errors.postalCode.message}
              </p>
            )}
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">
              Country <span className="text-red-500">*</span>
            </label>
            <Controller
              name="country"
              control={control}
              render={({ field }) => (
                <Select
                  {...field}
                  size="large"
                  className="w-full"
                  status={errors.country ? "error" : ""}
                >
                  <Select.Option value="US">United States</Select.Option>
                  <Select.Option value="CA">Canada</Select.Option>
                  <Select.Option value="GB">United Kingdom</Select.Option>
                  <Select.Option value="PK">Pakistan</Select.Option>
                  <Select.Option value="AU">Australia</Select.Option>
                  <Select.Option value="IN">India</Select.Option>
                </Select>
              )}
            />
            {errors.country && (
              <p className="mt-1 text-sm text-red-500">
                {errors.country.message}
              </p>
            )}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-4 pt-4">
          <Button
            type="primary"
            htmlType="submit"
            size="large"
            loading={isSaving}
            className="bg-black hover:bg-gray-800"
          >
            {address ? "Update Address" : "Save Address"}
          </Button>

          {address && (
            <Button
              danger
              size="large"
              loading={isDeleting}
              onClick={handleDelete}
              type="default"
            >
              Delete Address
            </Button>
          )}
        </div>
      </form>

      {/* Info Box */}
      <div className="mt-8 rounded-lg bg-blue-50 p-4">
        <h4 className="mb-2 font-semibold text-blue-900">
          🔒 Your Information is Secure
        </h4>
        <p className="text-sm text-blue-800">
          Your address is stored securely and will only be used for shipping
          purposes. You can update or delete it anytime.
        </p>
      </div>
    </div>
  );
};

export default ChangeAddress;
