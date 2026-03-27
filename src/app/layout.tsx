import { PrismicPreview } from "@prismicio/next";
import { repositoryName } from "@/prismicio";
import './global.css'
import ViewCanvas from "@/components/ViewCanvas";

import Header from "@/components/Header";
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="overflow-x-hidden bg-yellow-300">
         <Header/>
       
        <main>
        <ViewCanvas/>
         {children}
        </main>
      </body>
      <PrismicPreview repositoryName={repositoryName} />
    </html>
  );
}
