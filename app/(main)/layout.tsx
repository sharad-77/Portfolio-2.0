import { Footer, Header } from "@/components/layout";

type MainLayoutProps = {
  children: React.ReactNode;
};

export default function MainLayout({ children }: MainLayoutProps) {
  return (
    <div className="flex min-h-screen w-full flex-col gap-4">
      <Header />
      <main className="mx-auto w-full max-w-2xl flex-1 px-4">{children}</main>
      <Footer />
    </div>
  );
}
