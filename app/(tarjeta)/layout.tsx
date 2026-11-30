import { GoogleAnalytics } from "@/components/site/GoogleAnalytics";

export default function CardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col bg-canvas">
      <GoogleAnalytics />
      {children}
    </div>
  );
}
