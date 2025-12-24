export default function AboutPage() {
  return (
    <div className="min-h-screen bg-black flex items-center justify-center">
      <div className="text-center">
        <h1
          className="text-6xl md:text-8xl pb-2 font-bold bg-[linear-gradient(180deg,rgba(235,243,210,1)_0%,rgba(193,246,17,1)_100%)] [-webkit-background-clip:text] bg-clip-text [-webkit-text-fill-color:transparent] [text-fill-color:transparent] mb-4"
          style={{
            fontFamily: "'Hitmarker Normal', sans-serif",
            fontWeight: 700,
          }}
        >
          Coming Soon
        </h1>
        <p className="text-white text-xl md:text-2xl font-normal">
          Learn more about Clutched Studio soon!
        </p>
      </div>
    </div>
  );
}
