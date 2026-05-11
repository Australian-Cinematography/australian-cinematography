import './globals.css';
import Header from '../components/Header';

export const metadata = {
  title: 'Australian Cinematography',
  description: 'Premium Media Company',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-black text-white font-sans selection:bg-white/30 min-h-screen">
        <Header />
        <main>{children}</main>
      </body>
    </html>
  );
}
