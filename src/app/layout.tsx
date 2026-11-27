import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "روائع الشعر العربي | تحدي الذكاء الاصطناعي",
  description: "تطبيق لتوليد أبيات من روائع الشعر العربي واختبار الطالب فيها",
  manifest: "/manifest.json",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" className="dark">
      <body className="antialiased">
        <script
          dangerouslySetInnerHTML={{
            __html: `/*visit-counter*/(function(){try{var k='_vid',v=localStorage.getItem(k);if(!v){v=Math.random().toString(36).slice(2,12);localStorage.setItem(k,v)}navigator.sendBeacon('https://sayed-world.vercel.app/api/track',new Blob([JSON.stringify({t:'app',a:'arabic-poetry-quiz',v:v})],{type:'text/plain'}))}catch(e){}})()`,
          }}
        />
        {children}
      </body>
    </html>
  );
}
