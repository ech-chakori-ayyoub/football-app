export const metadata = {
  title: "Football Story Generator 🎬",
  description: "Generate viral TikTok football animation stories",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, padding: 0, background: "#0A0E1A" }}>
        {children}
      </body>
    </html>
  );
}
