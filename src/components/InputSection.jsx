import { useState, useEffect } from 'react';
import './InputSection.css';

export default function InputSection({ onStart, initialNames = [] }) {
  const [text, setText] = useState(initialNames.length > 0 ? initialNames.join('\n') : '');
  const [count, setCount] = useState(1);
  const [prizeName, setPrizeName] = useState('');
  const [notification, setNotification] = useState('');

  // Update text if initialNames changes (e.g. continuing with remaining pool)
  useEffect(() => {
    if (initialNames.length > 0) {
      setText(initialNames.join('\n'));
    }
  }, [initialNames]);

  const handleBlur = () => {
    const rawLines = text.split('\n');
    const filteredLines = rawLines.map(n => n.trim()).filter(n => n !== '');

    const seen = new Set();
    const duplicates = new Set();
    const uniqueLines = [];

    for (const line of filteredLines) {
      if (seen.has(line)) {
        duplicates.add(line);
      } else {
        seen.add(line);
        uniqueLines.push(line);
      }
    }

    if (duplicates.size > 0) {
      setText(uniqueLines.join('\n'));
      const duplicateNames = [...duplicates].join(', ');
      setNotification(`已自動移除重複名單：${duplicateNames} ✨`);
      setTimeout(() => setNotification(''), 5000);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Split, trim, filter empty
    let rawNames = text.split('\n').map(n => n.trim()).filter(n => n);

    // Deduplicate (Should be already done by blur, but double check)
    const uniqueNames = [...new Set(rawNames)];

    if (uniqueNames.length < rawNames.length) {
      // Optional: Notify user or just proceed with unique
      // We will just proceed with unique to solve the user's problem directly
      console.log('Removed duplicates:', rawNames.length - uniqueNames.length);
    }

    const names = uniqueNames;

    if (names.length === 0) {
      alert('請輸入抽獎名單');
      return;
    }

    if (count <= 0) {
      alert('中獎人數必須大於 0');
      return;
    }

    if (count > names.length) {
      alert('中獎人數不能多於總人數');
      return;
    }

    onStart(names, parseInt(count), prizeName || '幸運大獎');
  };

  return (
    <div className="input-card">
      <h1 className="title">🎉 幸運大抽獎</h1>
      {notification && <div className="notification">{notification}</div>}
      <form onSubmit={handleSubmit} className="form">
        <div className="form-group">
          <label>參與名單 (一行一個名字)</label>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            onBlur={handleBlur}
            placeholder="張三&#10;李四&#10;王五"
            rows={8}
            className="textarea"
          />
          <div className="count-display">目前人數: {text.split('\n').filter(n => n.trim()).length}</div>
        </div>

        <div className="form-group">
          <label>獎項名稱</label>
          <input
            type="text"
            value={prizeName}
            onChange={(e) => setPrizeName(e.target.value)}
            placeholder="例如：頭獎、幸運獎"
            className="input-text"
          />
        </div>

        <div className="form-group">
          <label>抽出人數</label>
          <input
            type="number"
            min="1"
            value={count}
            onChange={(e) => setCount(e.target.value)}
            className="input-number"
          />
        </div>

        <button type="submit" className="start-btn">
          開始抽獎 🚀
        </button>
      </form>
    </div>
  );
}
