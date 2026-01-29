import './WinnerDisplay.css';

export default function WinnerDisplay({ winners, currentWinner, isFinished, onRestart, onContinue, totalWinners, prizeName }) {
    return (
        <div className="winner-container">
            {prizeName && (
                <div className="prize-banner">
                    正在進行：<span>{prizeName}</span>
                </div>
            )}

            {!isFinished && (
                <div className="drawing-status">
                    {currentWinner ? (
                        <div className="current-winner-card">
                            <div className="crown">👑</div>
                            <h2 className="winner-label">恭喜中獎</h2>
                            <div className="winner-name">{currentWinner}</div>
                            {prizeName && <div className="winner-prize">{prizeName} 得主</div>}
                        </div>
                    ) : (
                        <div className="preparing">
                            <div className="spinner"></div>
                            <p>正在抽出 {prizeName ? `${prizeName} 的` : ''}第 {winners.length + 1} 位幸運兒...</p>
                        </div>
                    )}
                </div>
            )}

            {isFinished && (
                <div className="completion-card">
                    <h1>🎉 {prizeName || '抽獎'} 結束 🎉</h1>
                    <div className="action-buttons">
                        <button onClick={onContinue} className="restart-btn continue-btn">繼續抽獎</button>
                        <button onClick={onRestart} className="restart-btn secondary-btn">全新開始</button>
                    </div>
                </div>
            )}

            {winners.length > 0 && (
                <div className="winners-list-section">
                    <h3>🏆 中獎名單 ({winners.length}/{totalWinners})</h3>
                    <div className="winners-grid">
                        {winners.map((name, index) => (
                            <div key={index} className="winner-item">
                                <span className="winner-rank">#{index + 1}</span>
                                <span className="winner-text">{name}</span>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}
