export default function Search() {
    return (
        <div className="flex flex-col items-center space-y-4">
            <div className="flex items-center border border-yellow-400 rounded-full px-4 py-2 w-96 bg-white">
                <span className="material-icons text-yellow-400 mr-2">search</span>
                <input
                    type="text"
                    placeholder="Search..."
                    className="flex-1 outline-none"
                />
            </div>
            <div className="space-x-4">
                <button className="bg-yellow-300 px-4 py-1 rounded hover:bg-yellow-400">Search</button>
                <button className="bg-yellow-300 px-4 py-1 rounded hover:bg-yellow-400">Image Search</button>
            </div>
        </div>
    );
}
