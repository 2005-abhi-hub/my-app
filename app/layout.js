// app/layout.js

import "./globals.css";
import Navbar from "@/components/Navbar";
import { AuthProvider } from "@/context/AuthContext";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <AuthProvider>   {/* ✅ HERE */}
          <Navbar />
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}