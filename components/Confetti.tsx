import React from 'react';

const CONFETTI_COUNT = 100;
const COLORS = ['#fde047', '#86efac', '#67e8f9', '#f9a8d4', '#fca5a5'];

const Confetti: React.FC = () => {
    const confettiPieces = React.useMemo(() => {
        return Array.from({ length: CONFETTI_COUNT }).map((_, i) => ({
            id: i,
            style: {
                left: `${Math.random() * 100}%`,
                backgroundColor: COLORS[Math.floor(Math.random() * COLORS.length)],
                animation: `confetti-fall ${Math.random() * 3 + 2}s linear ${Math.random() * 2}s forwards, confetti-rotate ${Math.random() * 2 + 1}s linear infinite`,
            },
        }));
    }, []);

    return (
        <div className="absolute inset-0 pointer-events-none z-10" aria-hidden="true">
            {confettiPieces.map(piece => (
                <div
                    key={piece.id}
                    className="absolute w-2 h-4 top-[-20px] rounded"
                    style={piece.style}
                />
            ))}
        </div>
    );
};

export default Confetti;
