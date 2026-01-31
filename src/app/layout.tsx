import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'EURL APF - Ayadi Porte et Fenêtre',
  description:
    'EURL APF - Ayadi Porte et Fenêtre, fabrication de portes et fenêtres en aluminium de haute qualité à Tlemcen, Algérie.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
