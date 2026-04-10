import { getSession } from "@/lib/firebase/session";
import { getFullWatchlist } from "@/lib/actions/watchlist.actions";
import { getAlerts } from "@/lib/actions/alert.actions";
import { getMultipleQuotes } from "@/lib/actions/finnhub.actions";
import { getNews } from "@/lib/actions/finnhub.actions";
import WatchlistTable from "@/components/WatchlistTable";
import AlertsList from "@/components/AlertsList";
import MarketNews from "@/components/MarketNews";
import { redirect } from "next/navigation";

import { WatchlistItem } from "@/database/models/watchlist.model";

interface SerializedWatchlistItem {
    symbol: string;
    company: string;
    addedAt: string;
    userId: string;
}

export default async function WatchlistPage() {
    const session = await getSession();
    if (!session?.user?.email) redirect("/sign-in");

    const email = session.user.email;
    const watchlist = await getFullWatchlist(email);
    const alerts = await getAlerts(email);

    // Fetch real-time data for the table
    const symbols = watchlist.map(i => i.symbol);
    const quotes = symbols.length > 0 ? await getMultipleQuotes(symbols) : {};

    // Serialize MongoDB objects into plain JavaScript objects 
    const plainWatchlist = JSON.parse(JSON.stringify(watchlist));

    // Combine watchlist with quotes
    const watchlistWithData = plainWatchlist.map((item: SerializedWatchlistItem) => ({
        ...item,
        price: quotes[item.symbol]?.c || 0,
        change: quotes[item.symbol]?.d || 0,
        changePercent: quotes[item.symbol]?.dp || 0
    }));

    // Fetch relevant news
    const news = await getNews(symbols);

    return (
        <div className="container py-8 flex flex-col gap-10">
            <header className="flex flex-col gap-2">
                <h1 className="text-3xl font-bold text-gray-700">My Watchlist</h1>
                <p className="text-gray-500">Manage your tracking goals and set price targets.</p>
            </header>

            <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
                {/* Main Watchlist Table */}
                <div className="xl:col-span-2 flex flex-col gap-6">
                    <WatchlistTable watchlist={watchlistWithData} userEmail={email} />

                    <div className="mt-8">
                        <h2 className="text-xl font-semibold text-slate-700 mb-6">Recent Watching News</h2>
                        <MarketNews news={news} />
                    </div>
                </div>

                {/* Sidebar: Alerts */}
                <div className="flex flex-col gap-6">
                    <div className="bg-gray-800 rounded-xl border border-gray-600 p-6">
                        <h2 className="text-xl font-bold text-gray-100 mb-4">Price Alerts</h2>
                        <AlertsList alerts={JSON.parse(JSON.stringify(alerts))} userEmail={email} />
                    </div>
                </div>
            </div>
        </div>
    );
}
