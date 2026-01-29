import './HistoryList.css';

export default function HistoryList({ history }) {
    if (history.length === 0) return null;

    return (
        <div className="history-card">
            <h2 className="history-title">📜 榮譽榜</h2>
            <div className="history-content">
                {history.map((round, index) => (
                    <div key={index} className="history-group">
                        <div className="history-prize-badge">{round.prize}</div>
                        <div className="history-names">
                            {round.names.map((name, i) => (
                                <span key={i} className="history-name-tag">{name}</span>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
