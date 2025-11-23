export const metadata = {
  title: "Agentic - Offre",
  description: "Informations sur la gratuit? et le nombre d'essais"
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body style={{ fontFamily: "Inter, system-ui, Arial, sans-serif", background: "#0b1020", color: "#e6ecff", margin: 0 }}>
        {children}
      </body>
    </html>
  );
}

