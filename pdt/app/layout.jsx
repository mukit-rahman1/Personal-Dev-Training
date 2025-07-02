import "@/styles/globals.css";
import Heading from "../components/Heading";
import Link from "next/link";
import ScoreChartWrapper from "../components/ScoreChartWrapper";

export const metadata = {
  title: "Dev Training",
  description: "Made to become a better developer everyday.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
          <Link href="/">
            <Heading />
          </Link>
          {children}

          <ScoreChartWrapper />
      </body>
    </html>
  );
}
