export const metadata = {
  title: "SSB Services",
  description: "Small business help, without the headache.",
  themeColor: "#0e0e0e",
  icons: { icon: "/favicon.ico" },
  openGraph: {
    title: "SSB Services",
    description: "Small business help, without the headache.",
    type: "website",
    url: "https://example.com",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="antialiased min-h-screen">
        {children}
      </body>
    </html>
  );
}
