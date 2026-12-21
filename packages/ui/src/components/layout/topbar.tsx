/** topbar.tsx - top strip: app title now; add notification bell, language and profile menu here later. */
export function Topbar({ appName }: { appName: string }) {
  return (
    <header className="flex h-14 items-center justify-between border-b bg-white px-4">
      <span className="font-medium">{appName}</span>
      <div id="topbar-actions" />
    </header>
  );
}
