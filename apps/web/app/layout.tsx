export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{ background: '#05070f', color: '#f7f9ff', fontFamily: 'Inter, sans-serif' }}>{children}</body>
    </html>
  );
}
