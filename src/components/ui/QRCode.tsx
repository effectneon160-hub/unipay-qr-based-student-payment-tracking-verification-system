import React from 'react';
interface QRCodeProps {
  receiptId: string;
  size?: 'sm' | 'md' | 'lg';
}
export const QRCode: React.FC<QRCodeProps> = ({ receiptId, size = 'md' }) => {
  // Simple deterministic hash function to generate a pseudo-random sequence based on the receiptId
  const generatePattern = (seed: string, length: number) => {
    let hash = 0;
    for (let i = 0; i < seed.length; i++) {
      hash = (hash << 5) - hash + seed.charCodeAt(i);
      hash |= 0; // Convert to 32bit integer
    }
    // Use a simple linear congruential generator (LCG)
    const m = 0x80000000; // 2^31
    const a = 1103515245;
    const c = 12345;
    let state = hash ? hash : 1; // Seed must not be zero
    const pattern = [];
    for (let i = 0; i < length; i++) {
      state = (a * state + c) % m;
      // Normalize to 0-1 and check if > 0.5
      pattern.push(state / m > 0.5);
    }
    return pattern;
  };
  const dimensions = {
    sm: 'w-24 h-24',
    md: 'w-32 h-32',
    lg: 'w-48 h-48'
  };
  const gridSize = 6;
  const totalCells = gridSize * gridSize;
  const pattern = generatePattern(receiptId, totalCells);
  return (
    <div
      className={`${dimensions[size]} bg-white p-2 border border-slate-200 rounded-lg mx-auto relative`}>
      
      <div className={`w-full h-full grid grid-cols-6 grid-rows-6 gap-0.5`}>
        {pattern.map((isFilled, i) =>
        <div
          key={i}
          className={`rounded-sm ${isFilled ? 'bg-slate-800' : 'bg-transparent'}`}>
        </div>
        )}
      </div>
      {/* QR Code Corner Markers */}
      <div className="absolute top-2 left-2 w-1/4 h-1/4 border-4 border-slate-800 rounded-sm bg-white"></div>
      <div className="absolute top-2 right-2 w-1/4 h-1/4 border-4 border-slate-800 rounded-sm bg-white"></div>
      <div className="absolute bottom-2 left-2 w-1/4 h-1/4 border-4 border-slate-800 rounded-sm bg-white"></div>
    </div>);

};