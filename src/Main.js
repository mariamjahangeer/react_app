import Search from './Search';

export default function Main() {
    return (
        <main className="flex flex-col items-center justify-center flex-1">
            <h1 className="text-6xl font-bold text-orange-500 mb-6">Foogle</h1>
            <Search />
        </main>
    );
}
