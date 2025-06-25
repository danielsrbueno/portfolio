export default function Template({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="w-full h-full mx-auto max-w-6xl max-sm:px-4 max-xl:px-2 2xl:max-w-7xl">
      {children}
    </div>
  );
}