"use client";

import React, { useState } from "react";
import { useGetSellerProfile } from "@/api/seller-account";
import { Button, InputNumber, Modal, Popconfirm, Table, Tabs, Tag } from "antd";
import {
  useDeleteProduct,
  useGetProducts,
  useUpdateProductPrice, // ✅ import new hook
} from "@/api/products";
import { ProductStatus } from "@prisma/client";
import Link from "next/link";
import Image from "next/image";
import { DeleteOutlined, EditOutlined } from "@ant-design/icons";
import { makeProductSlug } from "@/helpers";

type StatusFilter = ProductStatus | "all";

const MyStore = () => {
  const { data: seller, isLoading, isError } = useGetSellerProfile();
  const [status, setStatus] = useState<StatusFilter>("all");
  const [loadingAction, setLoadingAction] = useState<number | null>(null);
  const { data: products, isLoading: productsLoading } = useGetProducts({
    sortBy: "new",
  });
  const { mutateAsync: deleteProdct } = useDeleteProduct();

  // ✅ Price update modal states
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<any>(null);
  const [newPrice, setNewPrice] = useState<number | null>(null);

  // ✅ Hook for updating price
  const { mutateAsync: updatePrice, isPending: updatingPrice } =
    useUpdateProductPrice();

  // ✅ Delete product
  const handleDelete = async (id: number) => {
    try {
      setLoadingAction(id);
      await deleteProdct(id);
    } finally {
      setLoadingAction(null);
    }
  };

  // ✅ Handle modal open
  const openEditModal = (product: any) => {
    setSelectedProduct(product);
    setNewPrice(product.price); // prefill current price
    setIsModalOpen(true);
  };

  // ✅ Handle price update
  const handleUpdatePrice = async () => {
    if (!selectedProduct || newPrice === null) return;

    await updatePrice({
      id: selectedProduct.id,
      newPrice: newPrice.toString(),
    });

    setIsModalOpen(false);
    setSelectedProduct(null);
  };

  if (isLoading) return <p>Loading your store...</p>;
  if (isError)
    return <p>❌ Failed to load store info. Please try again later.</p>;
  if (!seller) return <p>You don’t have a seller profile yet.</p>;

  const filteredProducts =
    status === "all" ? products : products?.filter((p) => p.status === status);

  return (
    <div className="mx-auto space-y-4 px-4 sm:space-y-6 sm:px-6 md:px-12 lg:px-20">
      <div className="flex flex-col gap-4 border-t border-[#f0f0f0] py-4 sm:flex-row sm:items-center sm:justify-between sm:py-5">
        <h1 className="text-xl font-bold sm:text-2xl">{seller.storeName}</h1>
        <Link
          href="/add-product"
          className="rounded-md bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-blue-700 sm:text-base"
        >
          Add Product
        </Link>
      </div>

      <div className="flex flex-col gap-4 sm:flex-row sm:gap-5">
        {seller.logo && (
          <Image
            src={seller.logo}
            alt="Store Logo"
            width={120}
            height={120}
            className="h-24 w-24 rounded-md shadow sm:h-32 sm:w-32"
          />
        )}
        <div className="space-y-1 text-sm sm:text-base">
          <p>
            <strong>📞 Phone:</strong> {seller.phone}
          </p>
          <p>
            <strong>📍 Address:</strong> {seller.address}, {seller.city},{" "}
            {seller.country}
          </p>
          {seller.bankAccount && (
            <p>
              <strong>🏦 Bank Account:</strong> {seller.bankAccount}
            </p>
          )}
          {seller.description && (
            <p>
              <strong>🛍️ About:</strong> {seller.description}
            </p>
          )}
        </div>
      </div>

      <Tabs
        activeKey={status}
        onChange={(key) => setStatus(key as StatusFilter)}
        items={[
          { label: "All", key: "all" },
          ...Object.values(ProductStatus).map((key) => ({
            label: key,
            key,
          })),
        ]}
      />

      <Table
        rowKey="id"
        dataSource={filteredProducts}
        loading={productsLoading}
        onRow={(record) => ({
          onClick: (e) => {
            const target = e.target as HTMLElement;
            if (target.closest("button") || target.closest(".ant-btn")) return;

            window.location.href = `/product-detail/${makeProductSlug(
              record.title,
              Number(record.id),
            )}`;
          },
          style: { cursor: "pointer" },
        })}
        columns={[
          {
            key: "productImage",
            title: "Image",
            dataIndex: "productImage",
            render: (url: string) => (
              <Image
                src={url}
                alt="Product Image"
                width={60}
                height={60}
                style={{ borderRadius: 8, objectFit: "cover" }}
              />
            ),
          },
          { key: "title", title: "Title", dataIndex: "title", ellipsis: true },
          {
            key: "price",
            title: "Price $",
            dataIndex: "price",
          },
          {
            key: "status",
            title: "Status",
            dataIndex: "status",
            render: (status: string) => {
              let color = "";
              switch (status) {
                case "APPROVED":
                  color = "green";
                  break;
                case "PENDING":
                  color = "gold";
                  break;
                case "REJECTED":
                  color = "red";
                  break;
                default:
                  color = "default";
              }
              return (
                <Tag
                  color={color}
                  style={{
                    fontWeight: 600,
                    borderRadius: 6,
                    padding: "4px 10px",
                    textTransform: "capitalize",
                  }}
                >
                  {status}
                </Tag>
              );
            },
          },
          {
            key: "actions",
            title: "Actions",
            render: (_: any, record: any) => (
              <div className="flex gap-2">
                {/* ✅ Edit Price Button */}
                <Button
                  size="small"
                  icon={<EditOutlined />}
                  onClick={() => openEditModal(record)}
                >
                  Edit Price
                </Button>

                {/* ✅ Delete Button */}
                <Popconfirm
                  title="Delete this product?"
                  okText="Yes"
                  cancelText="No"
                  onConfirm={() => handleDelete(record.id)}
                >
                  <Button
                    danger
                    type="primary"
                    size="small"
                    loading={loadingAction === record.id}
                    icon={<DeleteOutlined />}
                  >
                    Delete
                  </Button>
                </Popconfirm>
              </div>
            ),
          },
        ]}
      />

      {/* ✅ Modal for editing price */}
      <Modal
        title={`Update Price — ${selectedProduct?.title || ""}`}
        open={isModalOpen}
        onOk={handleUpdatePrice}
        confirmLoading={updatingPrice}
        onCancel={() => setIsModalOpen(false)}
        okText="Update"
      >
        <p>Enter new price for this product:</p>
        <InputNumber
          min={0}
          className="mt-2 w-full"
          value={newPrice ?? undefined}
          onChange={(val) => setNewPrice(val ?? 0)}
          prefix="$"
        />
      </Modal>
    </div>
  );
};

export default MyStore;
