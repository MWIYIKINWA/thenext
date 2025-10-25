import ClientShell from "@/components/ClientShell";
import type { Metadata } from "next";
import "./globals.css";
import Providers from "@/components/Provider";

export const metadata: Metadata = {
  title: "Contivibe Media",
  description:
    "From content marketing to live streaming, our services are designed to elevate your brand. Professional media agency in Kampala, Uganda.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Providers>
          <ClientShell>
            {children}
          </ClientShell>
        </Providers>
      </body>
    </html>
  );
}