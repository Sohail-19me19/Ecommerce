"use client";

import {
  CARD_BRANDS,
  useDeletePaymentMethod,
  useGetUserPaymentMethod,
} from "@/api/payment-method";
import { App, Button, Card, Modal } from "antd";
import {
  CreditCardOutlined,
  DeleteOutlined,
  LockOutlined,
  ShoppingOutlined,
  CheckCircleOutlined,
  ClockCircleOutlined,
} from "@ant-design/icons";
import { useState } from "react";
import Link from "next/link";

const ChangePayment = () => {
  const { message } = App.useApp();
  const { data: paymentMethod, isLoading } = useGetUserPaymentMethod();
  const { mutateAsync: deletePayment, isPending: isDeleting } =
    useDeletePaymentMethod();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleDelete = async () => {
    try {
      await deletePayment();
      message.success("Payment method removed successfully!");
      setIsModalOpen(false);
    } catch (error: any) {
      message.error(error.message || "Failed to remove payment method");
    }
  };

  const showDeleteModal = () => {
    setIsModalOpen(true);
  };

  if (isLoading) {
    return (
      <div className="flex justify-center py-10">
        <div className="text-center">
          <ClockCircleOutlined className="mb-2 text-4xl text-gray-400" />
          <p>Loading payment info...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl">
      <h2 className="mb-6 text-2xl font-bold">Payment Method</h2>

      {paymentMethod?.cardLast4 ? (
        <div>
          <p className="mb-6 text-gray-600">
            Your saved payment method will be used for faster checkout.
          </p>

          {/* Payment Card Display */}
          <Card className="mb-6 border-2 border-green-200 bg-gradient-to-br from-green-50 to-white">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
                  <CreditCardOutlined className="text-3xl text-green-600" />
                </div>
                <div>
                  <div className="mb-1 flex items-center gap-2">
                    <p className="text-lg font-semibold capitalize">
                      {CARD_BRANDS[paymentMethod.cardBrand || "unknown"]}
                    </p>
                    <span className="text-gray-400">••••</span>
                    <span className="font-mono text-lg font-semibold">
                      {paymentMethod.cardLast4}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircleOutlined className="text-green-600" />
                    <p className="text-sm text-gray-600">
                      Primary payment method
                    </p>
                  </div>
                </div>
              </div>

              <Button
                danger
                icon={<DeleteOutlined />}
                size="large"
                onClick={showDeleteModal}
              >
                Remove
              </Button>
            </div>
          </Card>

          {/* Info Sections */}
          <div className="space-y-4">
            {/* Security Info */}
            <div className="rounded-lg bg-blue-50 p-4">
              <div className="flex items-start gap-3">
                <LockOutlined className="mt-1 text-xl text-blue-600" />
                <div>
                  <h4 className="mb-1 font-semibold text-blue-900">
                    Secure Payment Storage
                  </h4>
                  <p className="text-sm text-blue-800">
                    Your card details are securely stored by Stripe. We never
                    store your full card number or CVV on our servers.
                  </p>
                </div>
              </div>
            </div>

            {/* Benefits */}
            <div className="rounded-lg border border-gray-200 p-4">
              <h4 className="mb-3 font-semibold">Benefits of saved payment</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-center gap-2">
                  <CheckCircleOutlined className="text-green-600" />
                  Lightning-fast checkout process
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircleOutlined className="text-green-600" />
                  One-click purchases on future orders
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircleOutlined className="text-green-600" />
                  Bank-level security with Stripe
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircleOutlined className="text-green-600" />
                  Remove anytime with one click
                </li>
              </ul>
            </div>
          </div>

          {/* Delete Confirmation Modal */}
          <Modal
            title="Remove Payment Method"
            open={isModalOpen}
            onOk={handleDelete}
            onCancel={() => setIsModalOpen(false)}
            okText="Yes, Remove"
            cancelText="Cancel"
            okButtonProps={{
              danger: true,
              loading: isDeleting,
            }}
          >
            <p className="mb-4">
              Are you sure you want to remove this payment method?
            </p>
            <div className="rounded bg-gray-50 p-3">
              <p className="font-semibold capitalize">
                {CARD_BRANDS[paymentMethod.cardBrand || "unknown"]} ••••{" "}
                {paymentMethod.cardLast4}
              </p>
            </div>
            <p className="mt-4 text-sm text-gray-600">
              You&apos;ll need to enter your card details again on your next
              purchase.
            </p>
          </Modal>
        </div>
      ) : (
        <div>
          <p className="mb-6 text-gray-600">
            No payment method saved yet. Your payment method will be saved
            automatically after your first purchase.
          </p>

          {/* Empty State Card */}
          <Card className="mb-6 border-2 border-dashed border-gray-300">
            <div className="flex flex-col items-center py-8 text-center">
              <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-gray-100">
                <CreditCardOutlined className="text-4xl text-gray-400" />
              </div>
              <h3 className="mb-2 text-lg font-semibold">No Payment Method</h3>
              <p className="mb-4 max-w-md text-gray-500">
                Complete a purchase to save your payment method for faster
                checkout next time.
              </p>
              <Link href="/">
                <Button
                  type="primary"
                  size="large"
                  icon={<ShoppingOutlined />}
                  className="bg-black hover:bg-gray-800"
                >
                  Start Shopping
                </Button>
              </Link>
            </div>
          </Card>

          {/* Why Save Payment Method */}
          <div className="rounded-lg bg-gray-50 p-6">
            <h4 className="mb-4 flex items-center gap-2 font-semibold">
              <LockOutlined className="text-blue-600" />
              Why save a payment method?
            </h4>
            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <h5 className="mb-1 font-medium text-gray-900">
                  ⚡ Faster Checkout
                </h5>
                <p className="text-sm text-gray-600">
                  Skip entering card details every time you shop
                </p>
              </div>
              <div>
                <h5 className="mb-1 font-medium text-gray-900">
                  🔒 Secure Storage
                </h5>
                <p className="text-sm text-gray-600">
                  Protected by Stripe&apos;s world-class security
                </p>
              </div>
              <div>
                <h5 className="mb-1 font-medium text-gray-900">
                  🎯 One-Click Buy
                </h5>
                <p className="text-sm text-gray-600">
                  Purchase your favorites with a single click
                </p>
              </div>
              <div>
                <h5 className="mb-1 font-medium text-gray-900">
                  ✋ Full Control
                </h5>
                <p className="text-sm text-gray-600">
                  Remove or update your payment method anytime
                </p>
              </div>
            </div>
          </div>

          {/* How It Works */}
          <div className="mt-6 rounded-lg border border-blue-200 bg-blue-50 p-4">
            <h4 className="mb-3 font-semibold text-blue-900">
              How payment saving works
            </h4>
            <ol className="space-y-2 text-sm text-blue-800">
              <li className="flex gap-2">
                <span className="font-semibold">1.</span>
                <span>Add items to cart and proceed to checkout</span>
              </li>
              <li className="flex gap-2">
                <span className="font-semibold">2.</span>
                <span>Enter your card details in the secure Stripe form</span>
              </li>
              <li className="flex gap-2">
                <span className="font-semibold">3.</span>
                <span>
                  After successful payment, we&apos;ll save your card info (last
                  4 digits only)
                </span>
              </li>
              <li className="flex gap-2">
                <span className="font-semibold">4.</span>
                <span>Next time, enjoy instant checkout!</span>
              </li>
            </ol>
          </div>
        </div>
      )}
    </div>
  );
};

export default ChangePayment;
