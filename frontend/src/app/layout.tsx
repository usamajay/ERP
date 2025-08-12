export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header style={{padding:12,borderBottom:'1px solid #eee'}}>ALMEHBOOB ERP</header>
        <main style={{padding:16}}>{children}</main>
      </body>
    </html>
  );
}