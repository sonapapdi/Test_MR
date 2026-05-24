import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
   title: "CRM System",
   description: "Role-based CRM dashboard",
}

export default function RootLayout({
   children,
}: {
   children: React.ReactNode
}) {
   return (
      <html lang="en">
         <body>
            {children}
         </body>
      </html>
   )
}