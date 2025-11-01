// src/app/(admin)/dashboard/page.tsx  (update with this file content)
"use client";

import {
  useDeleteProduct,
  useEditStatus,
  useGetProducts,
} from "@/api/products";
import Image from "next/image";
import React, { useState } from "react";
import {
  Button,
  Popconfirm,
  Select,
  Table,
  Tabs,
  Tag,
  Modal,
  Input,
} from "antd";
import { ProductStatus } from "@prisma/client";
import {
  CheckCircleOutlined,
  CloseCircleOutlined,
  DeleteOutlined,
} from "@ant-design/icons";
import { useGetAllSellers } from "@/api/user-profile";
import { makeProductSlug } from "@/helpers";
import { useRejectProduct } from "@/api/admin";

type StatusFilter = ProductStatus | "all";
const { TextArea } = Input;

const Dashboard = () => {
  const [status, setStatus] = useState<StatusFilter | ProductStatus>("all");
  const [selectedSeller, setSelectedSeller] = useState<string>("all");
  const [loadingAction, setLoadingAction] = useState<{
    id: number;
    type: string;
  } | null>(null);

  const {
    data: products,
    isPending: productsLoading,
    isError,
  } = useGetProducts({});
  const { data: sellers } = useGetAllSellers();
  const { mutateAsync: editStatus } = useEditStatus();
  const { mutateAsync: deleteProdct } = useDeleteProduct();
  const { mutateAsync: rejectProduct } = useRejectProduct();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [rejectReason, setRejectReason] = useState("");
  const [targetProductId, setTargetProductId] = useState<number | null>(null);

  const handleApprove = async (id: number) => {
    try {
      setLoadingAction({ id, type: "approve" });
      await editStatus({ id, status: ProductStatus.APPROVED });
    } finally {
      setLoadingAction(null);
    }
  };

  const openRejectModal = (id: number) => {
    setTargetProductId(id);
    setRejectReason("");
    setIsModalOpen(true);
  };

  const confirmReject = async () => {
    if (!targetProductId) return;
    try {
      setLoadingAction({ id: targetProductId, type: "reject" });

      await rejectProduct({ id: targetProductId, reason: rejectReason });
      setIsModalOpen(false);
    } finally {
      setLoadingAction(null);
    }
  };

  const handleDelete = async (id: number) => {
    try {
      setLoadingAction({ id, type: "delete" });
      await deleteProdct(id);
    } finally {
      setLoadingAction(null);
    }
  };

  if (isError) {
    return (
      <div className="flex h-64 items-center justify-center">
        <p className="text-red-500">❌ Failed to load products</p>
      </div>
    );
  }

  const filteredProducts = (products || [])
    .filter((p) => (status === "all" ? true : p.status === status))
    .filter((p) =>
      selectedSeller === "all" ? true : p.userId === selectedSeller,
    );

  return (
    <div className="p-6">
      <h1 className="mb-6 text-2xl font-bold">📦 Products Dashboard</h1>

      <Select
        value={selectedSeller}
        onChange={(val) => setSelectedSeller(val)}
        style={{ width: 200, marginBottom: 16 }}
        options={[
          { label: "All Sellers", value: "all" },
          ...(sellers || []).map((s) => ({ label: s.name, value: s.id })),
        ]}
      />

      <Tabs
        activeKey={status}
        onChange={(key) => setStatus(key as StatusFilter)}
        className="mb-6"
        items={[
          { label: "All", key: "all" },
          ...Object.values(ProductStatus).map((key) => ({
            label: key.charAt(0) + key.slice(1).toLowerCase(),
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
            window.location.href = `/product-detail/${makeProductSlug(record.title, Number(record.id))}`;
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
          { key: "title", title: "Title", dataIndex: "title" },
          {
            key: "description",
            title: "Description",
            dataIndex: "description",
            ellipsis: true,
          },
          { key: "price", title: "Price $", dataIndex: "price" },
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
                <Button
                  type="primary"
                  size="small"
                  icon={<CheckCircleOutlined />}
                  loading={
                    loadingAction?.id === record.id &&
                    loadingAction?.type === "approve"
                  }
                  className="bg-green-600 hover:bg-green-700"
                  onClick={() => handleApprove(record.id)}
                >
                  Approve
                </Button>

                {/* Open modal to collect reject reason */}
                <Button
                  type="default"
                  size="small"
                  danger
                  icon={<CloseCircleOutlined />}
                  loading={
                    loadingAction?.id === record.id &&
                    loadingAction?.type === "reject"
                  }
                  onClick={() => openRejectModal(record.id)}
                >
                  Reject
                </Button>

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
                    loading={
                      loadingAction?.id === record.id &&
                      loadingAction?.type === "delete"
                    }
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

      {/* Modal for rejection reason */}
      <Modal
        title="Reject Product & Notify Seller"
        open={isModalOpen}
        onOk={confirmReject}
        onCancel={() => setIsModalOpen(false)}
        okText="Send & Reject"
        confirmLoading={loadingAction?.type === "reject"}
      >
        <p>
          Please provide the reason for rejecting this product — the seller will
          receive it via email.
        </p>
        <TextArea
          rows={6}
          value={rejectReason}
          onChange={(e) => setRejectReason(e.target.value)}
          placeholder="Type the rejection reason here..."
        />
      </Modal>
    </div>
  );
};

export default Dashboard;
