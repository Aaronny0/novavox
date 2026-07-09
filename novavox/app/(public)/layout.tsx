import Header from "@/components/public/Header";
import Footer from "@/components/public/Footer";
import ScrollToTop from "@/components/public/ScrollToTop";

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Header />
      <main role="main">{children}</main>
      <Footer />
      <ScrollToTop />
    </>
  );
}
