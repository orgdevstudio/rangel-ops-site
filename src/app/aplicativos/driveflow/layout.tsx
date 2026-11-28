import { dfDisplay } from "@/components/apps/driveflow/font";

export default function DriveFlowLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <div data-app-theme="driveflow" className={dfDisplay.variable}>
      {children}
    </div>
  );
}
