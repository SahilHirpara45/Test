import { Inter } from "next/font/google";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v15-appRouter";
import { ThemeProvider } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import muiTheme from "../theme/muiTheme";
import StoreProvider from "../store/StoreProvider";
import Navbar from "../components/common/Navbar";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata = {
  title: "AuthHub — MERN Auth System",
  description:
    "A full-stack MERN authentication system with JWT, file uploads, and a user dashboard.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={inter.variable}>
      <body className={inter.className}>
        <StoreProvider>
          <AppRouterCacheProvider>
            <ThemeProvider theme={muiTheme}>
              <CssBaseline />
              <Navbar />
              <main>{children}</main>
            </ThemeProvider>
          </AppRouterCacheProvider>
        </StoreProvider>
      </body>
    </html>
  );
}
