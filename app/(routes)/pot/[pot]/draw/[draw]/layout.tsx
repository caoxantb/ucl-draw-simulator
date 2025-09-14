export default function SingleTeamDrawLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="relative bg-[url(/png/bg/ucl-bg-5.png)] bg-fixed bg-cover font-champions px-[10%]">
      <div className="absolute inset-0 bg-black/70 pointer-events-none"></div>
      <div className="relative z-10 min-h-screen flex flex-col items-center gap-2 py-20">
        {children}
      </div>
    </div>
  );
}
