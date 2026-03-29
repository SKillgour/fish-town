import type { Metadata } from "next";
import "./globals.css";
import FTHeader from "@/components/FTHeader";
import FTFooter from "@/components/FTFooter";

export const metadata: Metadata = {
  title: "Fishtown Takeaways | Fish, Chips & Malaysian Fusion | Palmerston North",
  description:
    "Fresh fish & chips, Malaysian specials, curries, burgers and noodles. Cooked in 100% pure rice bran oil. 392 Ferguson Street, Palmerston North. Order online.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800;900&family=Inter:wght@300;400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <FTHeader />
        <main>{children}</main>
        <FTFooter />
      </body>
    </html>
  );
}
