import Sidebar from "@/components/sidebar/sidebar";


export default function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div>
      <div className="flex h-screen w-full">
        <Sidebar/>
        {children}
      </div>

    </div>
  );
}
