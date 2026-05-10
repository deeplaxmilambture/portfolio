import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Deeplaxmi Lambture — Data Engineer",
  description:
    "Data Engineer building reliable lakehouse pipelines on Azure. 5+ years shipping ETL/ELT, dimensional models, and BI-ready datasets across real estate, healthcare, and financial services.",
  keywords: [
    "Data Engineer",
    "Azure Data Factory",
    "Databricks",
    "PySpark",
    "ETL",
    "Analytics Engineering",
    "Lakehouse",
  ],
  openGraph: {
    title: "Deeplaxmi Lambture — Data Engineer",
    description:
      "Pipelines that don't break at 3 AM. Lakehouse architecture, dimensional modeling, and analytics-ready data.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="bg-ink-950 text-bone-50 antialiased">{children}</body>
    </html>
  );
}
