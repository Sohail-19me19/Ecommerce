ALTER TABLE "Cart" ALTER COLUMN "quantity" DROP DEFAULT;
ALTER TABLE "Cart" ALTER COLUMN "isNotification" DROP DEFAULT;
ALTER TABLE "Cart"
ADD CONSTRAINT cart_userId_productId_size_color_unique
UNIQUE ("userId", "productId", "size", "color");
