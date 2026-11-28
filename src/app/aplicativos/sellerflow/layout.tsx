import { sfBody, sfDisplay } from "@/components/apps/sellerflow/font";

export default function SellerFlowLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <div
      data-app-theme="sellerflow"
      className={`${sfDisplay.variable} ${sfBody.variable} font-sf`}
    >
      {children}
    </div>
  );
}
