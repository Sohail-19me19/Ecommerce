"use server";

import { withAuth } from "@/helpers";
import { db } from "@/db";
import { ProductStatus } from "@prisma/client";
import nodemailer from "nodemailer";
import { RejectProductInput } from "./dto";
import { ADMIN_EMAIL, ADMIN_PASSKEY } from "@/config";

const sendRejectionEmail = async (
  to: string,
  subject: string,
  html: string,
) => {
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: ADMIN_EMAIL,
      pass: ADMIN_PASSKEY,
    },
  });

  await transporter.sendMail({
    from: `<${ADMIN_EMAIL}>`,
    to,
    subject,
    html,
  });
};

export const rejectProductAction = async (data: RejectProductInput) =>
  withAuth<RejectProductInput, Promise<{ success: true }>>(
    data,
    async (args) => {
      const { id, reason } = args;

      const product = await db.product.findUnique({
        where: { id },
        include: { user: true },
      });

      if (!product) throw new Error("Product not found");

      const userEmail = product.user?.email;

      if (userEmail) {
        const subject = `Your product "${product.title}" was rejected`;
        const html = `
        <p>Hi ${product.user?.name ?? "Seller"},</p>
        <p>Your product "<strong>${product.title}</strong>" has been <strong>rejected</strong> by the admin.</p>
        <p><strong>Reason:</strong></p>
        <blockquote style="border-left:4px solid #eee;padding-left:12px;color:#333">
          ${reason.replace(/\n/g, "<br/>")}
        </blockquote>
        <p>If you have questions, reply to this email.</p>
        <p>Regards,<br/>Your Team</p>
      `;

        try {
          await sendRejectionEmail(userEmail, subject, html);
          await db.product.update({
            where: { id },
            data: {
              status: ProductStatus.REJECTED,
            },
          });
        } catch (err) {
          console.error("Failed to send rejection email:", err);
        }
      }

      return { success: true };
    },
  );
