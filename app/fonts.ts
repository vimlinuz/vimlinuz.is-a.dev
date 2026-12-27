import { Inter, JetBrains_Mono, Dancing_Script } from "next/font/google";
export const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
export const mono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  preload: false,
  weight: "400",
});
export const script = Dancing_Script({
  variable: "--font-script",
  subsets: ["latin"],
  preload: false,
  weight: "600",
});
