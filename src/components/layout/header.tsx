import { MobileSidebar } from "./mobile-sidebar";

export function Header() {
    return (
        <header className="sticky top-0 z-30 flex h-14 items-center gap-4 border-b bg-background/95 px-4 backdrop-blur sm:static sm:h-auto sm:border-0 sm:bg-transparent sm:px-6">
            <MobileSidebar />
            {/* The rest of the header can be added here */}
        </header>
    );
}
