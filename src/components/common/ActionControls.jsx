import React from 'react';
import { Bookmark, CheckCircle2 } from 'lucide-react';

export function ActionControls({
  item,
  store,
  onNotify,
  showLearned = true,
}) {
  const saved = store.isSaved(item.id);
  const learned = store.isLearned(item.id);

  const handleSave = (e) => {
    e.stopPropagation();
    const added = store.toggleSaveItem(item);
    onNotify?.(added ? `Saved "${item.title}"` : `Removed "${item.title}" from Saved`);
  };

  const handleLearned = (e) => {
    e.stopPropagation();
    store.toggleLearned(item);
    onNotify?.(
      learned ? `Unmarked "${item.title}"` : `Marked "${item.title}" as learned`
    );
  };

  return (
    <div className="action-bar">
      <button
        type="button"
        className={`bookmark-btn ${saved ? 'saved' : ''}`}
        onClick={handleSave}
        aria-pressed={saved}
      >
        <Bookmark size={14} fill={saved ? 'currentColor' : 'none'} />
        {saved ? 'Saved' : 'Save'}
      </button>

      {showLearned && (
        <button
          type="button"
          className={`learned-btn ${learned ? 'done' : ''}`}
          onClick={handleLearned}
          aria-pressed={learned}
        >
          <CheckCircle2 size={14} />
          {learned ? 'Learned' : 'Mark Learned'}
        </button>
      )}
    </div>
  );
}
