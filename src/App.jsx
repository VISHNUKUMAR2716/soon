import { useEffect, useRef, useState } from "react";

export function App() {
  const audioRef = useRef(null);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.play().catch(() => {
        setIsMusicPlaying(false);
      });
      setIsMusicPlaying(true);
    }
  }, []);

  const toggleMusic = () => {
    if (audioRef.current) {
      if (isMusicPlaying) {
        audioRef.current.pause();
        setIsMusicPlaying(false);
      } else {
        audioRef.current.play();
        setIsMusicPlaying(true);
      }
    }
  };

  return (
    <div className="relative h-screen w-full overflow-hidden bg-gradient-to-br from-pink-200 via-purple-200 to-blue-200 flex items-center justify-center">
      {/* 🎵 Background Music */}
      <audio ref={audioRef} loop>
        <source
          src="/Eppadi Vandhaayo-2-Downringtone.com.mp3"
          type="audio/mpeg"
        />
      </audio>

      {/* Music Control Button */}
      <button
        onClick={toggleMusic}
        className="absolute top-5 right-5 bg-white px-5 py-3 rounded-full shadow-lg hover:bg-pink-300 transition-all duration-300 transform hover:scale-110 font-semibold text-pink-600 z-50"
      >
        {isMusicPlaying ? "🎵 Pause Music" : "🎵 Play Music"}
      </button>

      {/* 💖 Main Content Card */}
      <div className="relative z-10 bg-white/90 backdrop-blur-sm rounded-3xl shadow-2xl p-12 max-w-2xl mx-4 animate-float">
        {/* Decorative Hearts */}
        <div className="absolute -top-6 -left-6 text-6xl animate-heartbeat">
          ❤️
        </div>
        <div
          className="absolute -top-6 -right-6 text-6xl animate-heartbeat"
          style={{ animationDelay: "0.5s" }}
        >
          💕
        </div>

        <div className="text-center">
          {/* Main Heading */}
          <h1 className="text-6xl md:text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 mb-6 animate-pulse">
            Your are a special person!
          </h1>

          {/* Emoji Divider */}
          <div className="flex justify-center gap-3 text-4xl my-6">
            <span className="animate-bounce">🌺</span>
            <span className="animate-bounce" style={{ animationDelay: "0.1s" }}>
              🌸
            </span>
            <span className="animate-bounce" style={{ animationDelay: "0.2s" }}>
              🌼
            </span>
            <span className="animate-bounce" style={{ animationDelay: "0.3s" }}>
              🌻
            </span>
            <span className="animate-bounce" style={{ animationDelay: "0.4s" }}>
              🌷
            </span>
          </div>

          {/* Main Message */}
          <div className="space-y-4 mb-8">
            <p className="text-2xl text-gray-700 font-medium">
              Sending you all the love and positive vibes for a speedy recovery!
            </p>
            <p className="text-xl text-gray-600 leading-relaxed">
You have a soft way of making someone feel special, and it’s something I truly admire about you. The way you express your thoughts feels so gentle and sincere, like you’re not trying too hard, yet it touches deeply. There’s a calm warmth in your words that lingers even after I’ve read them. It’s rare to come across someone who can make another person smile just by being thoughtful. I don’t know if you realize it, but the way you speak and care has a quiet magic to it.
            </p>
          </div>

          {/* Decorative Pills/Medicine Icons */}
          <div className="flex justify-center gap-4 text-3xl mb-6">
            <span>💘</span>
            <span>💘</span>
            <span>💝</span>
            <span>💝</span>
          </div>

          {/* Bottom Message */}
          <div className="mt-8 p-6 bg-gradient-to-r from-pink-100 to-purple-100 rounded-2xl">
            <p className="text-lg text-gray-700 font-semibold">
thank you nee ga ena kaga effort aduthu panna thu enaku romba romba romba santhosham thaan. I really appreciate it and it means a lot to me.
            </p>
         
          </div>
        </div>

        {/* Corner Flowers */}
        <div className="absolute bottom-4 left-4 text-3xl opacity-50">🌸</div>
        <div className="absolute bottom-4 right-4 text-3xl opacity-50">🌸</div>
      </div>

      {/* 🎈 Floating Balloons */}
      {[...Array(12)].map((_, i) => (
        <div
          key={"balloon" + i}
          className="absolute bottom-0 w-10 h-14 rounded-full animate-balloon"
          style={{
            left: `${Math.random() * 100}%`,
            backgroundColor: `hsl(${Math.random() * 360}, 70%, 60%)`,
            animationDelay: `${Math.random() * 5}s`,
            animationDuration: `${8 + Math.random() * 4}s`,
          }}
        >
          {/* Balloon String */}
          <div className="absolute top-full left-1/2 w-0.5 h-12 bg-gray-400" />
        </div>
      ))}

      {/* 🌸 Falling Flowers */}
      {[...Array(25)].map((_, i) => {
        const flowers = ["🌸", "🌺", "🌼", "🌻", "🌷", "🌹", "💐"];
        return (
          <div
            key={"flower" + i}
            className="absolute text-3xl animate-fall pointer-events-none"
            style={{
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${6 + Math.random() * 4}s`,
            }}
          >
            {flowers[Math.floor(Math.random() * flowers.length)]}
          </div>
        );
      })}

      {/* ✨ Sparkles/Stars */}
      {[...Array(15)].map((_, i) => (
        <div
          key={"star" + i}
          className="absolute text-2xl animate-pulse"
          style={{
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 3}s`,
            animationDuration: `${1 + Math.random() * 2}s`,
          }}
        >
          ✨
        </div>
      ))}

      {/* 🎇 Fireworks */}
      {[...Array(8)].map((_, i) => (
        <div
          key={"firework" + i}
          className="absolute w-5 h-5 rounded-full animate-firework"
          style={{
            top: `${20 + Math.random() * 60}%`,
            left: `${Math.random() * 100}%`,
            backgroundColor: `hsl(${Math.random() * 360}, 100%, 60%)`,
            animationDelay: `${Math.random() * 3}s`,
            boxShadow: `0 0 20px hsl(${Math.random() * 360}, 100%, 60%)`,
          }}
        />
      ))}

      {/* 🦋 Butterflies */}
      {[...Array(5)].map((_, i) => (
        <div
          key={"butterfly" + i}
          className="absolute text-4xl animate-float"
          style={{
            top: `${20 + Math.random() * 60}%`,
            left: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 2}s`,
            animationDuration: `${2 + Math.random() * 2}s`,
          }}
        >
          🦋
        </div>
      ))}
    </div>
  );
}

export default App;
