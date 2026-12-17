import type React from "react";

interface PageLayoutProps {
    sidebar: React.ReactNode,
    header: React.ReactNode,
    children: React.ReactNode
}

export function PageLayout({ sidebar, header, children }: PageLayoutProps) {
    return (
        <div className="flex min-h-screen">
            <aside className="w-64 bg-gray-800 text-white p-4 shrink-0">{sidebar}</aside>
            <div className="flex-1 flex  flex-col">
                <header className="bg-white p-4 border-b">{header}</header>
                <main className="p-6 bg-slate-50 flex-1">{children}</main>
            </div>
        </div>
    )
}