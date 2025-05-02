import "@/styles/globals.css";
import Heading from "../components/Heading";
import Link from "next/link";
import { VideoPlayerProvider } from "../components/VideoPlayerContext";
import VideoWidget from "../components/VideoWidget";

export const metadata = {
  title: "Dev Training",
  description: "Made to become a better developer everyday.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <VideoPlayerProvider>
          <Link href="/">
            <Heading />
          </Link>
          {children}
          <VideoWidget />
        </VideoPlayerProvider>
      </body>
    </html>
  );
}
