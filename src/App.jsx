import { useEffect, useRef } from "react";

function App() {
  const audioRef = useRef(null);

  useEffect(() => {
    audioRef.current.play().catch(() => {});
  }, []);

  return (
    <div className="relative h-screen w-full overflow-hidden bg-gradient-to-r from-pink-200 via-purple-200 to-blue-200 flex items-center justify-center">
      {/* 🎵 Background Music */}
      <audio ref={audioRef} loop>
        <source
          src="/Eppadi Vandhaayo-2-Downringtone.com.mp3"
          type="audio/mpeg"
        />
      </audio>

      <button
        onClick={() => audioRef.current.play()}
        className="absolute top-5 right-5 bg-white px-4 py-2 rounded-full shadow-lg hover:bg-pink-300 transition"
      >
        🎵 Play Music
      </button>

      {/* 💖 Main Content */}
      <div className="text-center z-10">
        <h1 className="text-5xl font-bold text-pink-600 mt-6 animate-pulse">
          Get Well Soon ❤️
        </h1>

        <p className="mt-6 text-xl text-gray-700 max-w-md mx-auto">
          The hardest part is over Now just close your eyes, rest peacefully,
          and recover slowly. You are stronger than you know, and you are deeply
          loved Every heartbeat is bringing you closer to full strength again.
          Let your body heal while your heart feels all the love around you 💕
          This is just a small chapter in your powerful story. Brighter, happier
          days are waiting for you very soon We can’t wait to see your beautiful
          smile shining again And remember… I’ll give you all the attention you
          need, 24 hours a day. I’ll always be there for you, no matter what
        </p>
      </div>

      {/* 🎈 Balloons */}
      {[...Array(8)].map((_, i) => (
        <div
          key={"balloon" + i}
          className="absolute bottom-0 w-10 h-14 rounded-full animate-balloon"
          style={{
            left: `${Math.random() * 100}%`,
            backgroundColor: `hsl(${Math.random() * 360}, 70%, 60%)`,
            animationDelay: `${Math.random() * 5}s`,
          }}
        />
      ))}

      {/* 🌸 Falling Flowers */}
      {[...Array(20)].map((_, i) => (
        <div
          key={"flower" + i}
          className="absolute text-2xl animate-fall"
          style={{
            left: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 5}s`,
          }}
        >
          🌸
        </div>
      ))}

      {/* 🎇 Fireworks */}
      {[...Array(6)].map((_, i) => (
        <div
          key={"firework" + i}
          className="absolute w-4 h-4 bg-yellow-400 rounded-full animate-firework"
          style={{
            top: `${Math.random() * 80}%`,
            left: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 3}s`,
          }}
        />
      ))}
    </div>
  );
}

export default App;
