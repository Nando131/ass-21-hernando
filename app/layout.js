import "./globals.css";
import { GlobalProvider } from "./context/GlobalProvider";

export const metadata = {
  title: "Multi Context App",
  description: "Theme + Language Context Example",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <GlobalProvider>{children}</GlobalProvider>
      </body>
    </html>
  );
}
