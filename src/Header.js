export default function Header() {
    return (
        <header className="flex justify-between items-center bg-yellow-300 p-4">
            <nav className="space-x-4">
                <a href="/about" className="text-sm hover:underline">About</a>
                <a href="/store" className="text-sm hover:underline">Store</a>
            </nav>
            <div className="space-x-4 flex items-center">
                <a href="/preferences" className="text-sm hover:underline">Preferences</a>
                <span className="material-icons">person</span>
            </div>
        </header>
    );
}
