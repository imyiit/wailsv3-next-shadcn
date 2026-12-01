import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
//@ts-ignore
import "./globals.css";
import { Header } from "@/components/layout";
import { ClientProviders } from "@/components/providers";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html className={"min-h-screen absolute w-full overflow-x-hidden"}>
      <body
        className={`${GeistSans.variable} ${GeistMono.variable} min-h-screen absolute w-full overflow-x-hidden`}
      >
        <ClientProviders>
          <Header />
          <div className="flex flex-col w-full">{children}</div>
        </ClientProviders>
      </body>
    </html>
  );
}
