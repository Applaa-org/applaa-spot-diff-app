import { useState } from "react";
import { AppShell, HeroSection, StatsRow, DataGrid } from "@/components/applaa";
import { APP_CONFIG } from "@/app-config";

export function Index() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentPuzzle, setCurrentPuzzle] = useState<number | null>(null);
  const [foundCount, setFoundCount] = useState(0);
  const [totalDiffs, setTotalDiffs] = useState(5);
  const [clickedSpots, setClickedSpots] = useState<number[]>([]);

  const startPuzzle = (itemId: number) => {
    const item = APP_CONFIG.items.find(i => i.id === itemId);
    setCurrentPuzzle(itemId);
    setFoundCount(0);
    setTotalDiffs(item?.value ? parseInt(item.value) || 5 : 5);
    setClickedSpots([]);
    setIsPlaying(true);
  };

  const handleSpotClick = () => {
    if (foundCount < totalDiffs) {
      const newCount = foundCount + 1;
      setFoundCount(newCount);
      setClickedSpots([...clickedSpots, clickedSpots.length]);

      if (newCount === totalDiffs) {
        setTimeout(() => {
          setIsPlaying(false);
          setCurrentPuzzle(null);
        }, 1500);
      }
    }
  };

  return (
    <AppShell>
      <HeroSection onCtaClick={() => setIsPlaying(true)} />
      {APP_CONFIG.features.stats && <StatsRow />}

      {/* Full-screen game overlay */}
      {isPlaying && currentPuzzle !== null && (
        <div className="fixed inset-0 z-50 flex flex-col bg-background p-4 md:p-6">
          {/* Header */}
          <div className="flex items-center justify-between mb-4">
            <button
              onClick={() => setIsPlaying(false)}
              className="px-4 py-2 bg-white/80 backdrop-blur-xl rounded-xl font-medium text-sm hover:bg-white/100 transition-colors"
            >
              ← Back
            </button>
            <div className="text-center">
              <div className="text-2xl font-bold">
                {foundCount}/{totalDiffs}
              </div>
              <div className="text-xs text-foreground/60">Found</div>
            </div>
            <div className="w-20" />
          </div>

          {/* Progress bar */}
          <div className="w-full h-2 bg-gray-200 rounded-full mb-4 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-pink-500 to-purple-500 transition-all duration-300"
              style={{ width: `${(foundCount / totalDiffs) * 100}%` }}
            />
          </div>

          {/* Puzzle area */}
          <div className="flex-1 grid grid-cols-2 gap-3 md:gap-4 relative">
            {/* Left image */}
            <div
              className="relative bg-white/80 backdrop-blur-xl rounded-2xl overflow-hidden cursor-pointer hover:shadow-lg transition-shadow"
              onClick={handleSpotClick}
            >
              <img
                src={`https://picsum.photos/seed/puzzle${currentPuzzle}a/400/400`}
                alt="Image 1"
                className="w-full h-full object-cover"
              />
              <div className="absolute top-2 left-2 bg-black/50 text-white text-xs px-2 py-1 rounded-full">
                Original
              </div>
            </div>

            {/* Right image */}
            <div
              className="relative bg-white/80 backdrop-blur-xl rounded-2xl overflow-hidden cursor-pointer hover:shadow-lg transition-shadow"
              onClick={handleSpotClick}
            >
              <img
                src={`https://picsum.photos/seed/puzzle${currentPuzzle}b/400/400`}
                alt="Image 2"
                className="w-full h-full object-cover"
              />
              <div className="absolute top-2 left-2 bg-black/50 text-white text-xs px-2 py-1 rounded-full">
                Compare
              </div>
            </div>

            {/* Found difference markers */}
            {clickedSpots.map((_, i) => (
              <div
                key={i}
                className="absolute w-8 h-8 md:w-12 md:h-12 border-4 border-yellow-400 rounded-full animate-pulse pointer-events-none"
                style={{
                  left: `${20 + Math.random() * 60}%`,
                  top: `${20 + Math.random() * 60}%`,
                  transform: 'translate(-50%, -50%)',
                  backgroundColor: 'rgba(250, 204, 21, 0.3)',
                }}
              >
                <div className="absolute inset-0 flex items-center justify-center text-yellow-600 font-bold text-lg md:text-xl">
                  ✓
                </div>
              </div>
            ))}
          </div>

          {/* Win message */}
          {foundCount === totalDiffs && (
            <div className="fixed inset-0 flex items-center justify-center bg-black/60 backdrop-blur-sm z-10">
              <div className="bg-white rounded-3xl p-8 text-center shadow-2xl animate-bounce">
                <div className="text-6xl mb-4">🎉</div>
                <h2 className="text-2xl font-bold mb-2">Amazing!</h2>
                <p className="text-gray-600">You found all {totalDiffs} differences!</p>
              </div>
            </div>
          )}

          <p className="text-center text-sm text-foreground/60 mt-4">
            Tap on any difference you spot!
          </p>
        </div>
      )}

      {/* Puzzle selection grid */}
      <DataGrid
        items={APP_CONFIG.items}
        columns={2}
        onItemClick={startPuzzle}
      />
    </AppShell>
  );
}
