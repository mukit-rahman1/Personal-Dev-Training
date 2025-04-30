import "@/styles/globals.css";
import Heading from "@/components/Heading"
export const metadata = {
  title: "Dev Training",
  description: "Made to become a better developer everyday.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>


        {children}
        <p>a</p>
      </body>
    </html>
  );
}
