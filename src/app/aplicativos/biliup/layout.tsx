import { buBody, buDisplay } from "@/components/apps/biliup/font";

export default function BiliUpLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <div
      data-app-theme="biliup"
      className={`${buDisplay.variable} ${buBody.variable} font-bu`}
    >
      {children}
    </div>
  );
}
