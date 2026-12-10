import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {title:"Instituto Rodrigo Ribeiro | Patrocínio",description:"Sua marca em jogo. Conheça as cotas de patrocínio e simule sua marca nos uniformes do Instituto Rodrigo Ribeiro."};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="pt-BR"><body>{children}</body></html>}