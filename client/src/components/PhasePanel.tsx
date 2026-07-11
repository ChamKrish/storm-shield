/**
 * PhasePanel Component
 *
 * Renders the interactive checklist for a specific monsoon phase
 * (before/during/after). Items persist their checked state in localStorage.
 */

import { useState, useEffect } from 'react';
import type { Phase, PhaseKey, ChecklistItem } from '../types';
import './PhasePanel.css';

interface PhasePanelProps {
  phase: Phase;
  phaseKey: PhaseKey;
}

const PRIORITY_COLORS: Record<string, string> = {
  high: '#ef4444',
  medium: '#f59e0b',
  low: '#22c55e',
};

const CATEGORY_ICONS: Record<string, string> = {
  home: '🏠',
  health: '🏥',
  travel: '🚗',
  supplies: '📦',
};

export default function PhasePanel({ phase, phaseKey }: PhasePanelProps) {
  const storageKey = `stormshield-checklist-${phaseKey}`;

  const [checkedItems, setCheckedItems] = useState<Set<string>>(() => {
    const stored = localStorage.getItem(storageKey);
    return stored ? new Set(JSON.parse(stored)) : new Set();
  });

  useEffect(() => {
    localStorage.setItem(storageKey, JSON.stringify([...checkedItems]));
  }, [checkedItems, storageKey]);

  const toggleItem = (id: string) => {
    setCheckedItems((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const completedCount = phase.checklist.filter((item) => checkedItems.has(item.id)).length;
  const totalCount = phase.checklist.length;
  const progressPercent = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  // Group items by priority
  const groupedItems = phase.checklist.reduce<Record<string, ChecklistItem[]>>((acc, item) => {
    const key = item.priority;
    if (!acc[key]) acc[key] = [];
    acc[key].push(item);
    return acc;
  }, {});

  return (
    <div className="phase-panel">
      <div className="phase-header">
        <div>
          <h2>{phase.title}</h2>
          <p className="phase-desc">{phase.description}</p>
        </div>
        <div className="progress-ring" role="progressbar" aria-valuenow={progressPercent} aria-valuemin={0} aria-valuemax={100}>
          <svg viewBox="0 0 80 80">
            <circle className="progress-bg" cx="40" cy="40" r="34" />
            <circle
              className="progress-fill"
              cx="40"
              cy="40"
              r="34"
              style={{ strokeDashoffset: `${213.6 - (213.6 * progressPercent) / 100}` }}
            />
          </svg>
          <span className="progress-text">{progressPercent}%</span>
        </div>
      </div>

      <div className="checklist-groups">
        {(['high', 'medium', 'low'] as const).map((priority) => {
          const items = groupedItems[priority];
          if (!items || items.length === 0) return null;
          return (
            <div key={priority} className="priority-group">
              <h3 className="priority-label" style={{ color: PRIORITY_COLORS[priority] }}>
                {priority === 'high' ? '🔴' : priority === 'medium' ? '🟡' : '🟢'}{' '}
                {priority.charAt(0).toUpperCase() + priority.slice(1)} Priority
              </h3>
              <ul className="checklist" role="list">
                {items.map((item) => (
                  <li
                    key={item.id}
                    className={`checklist-item ${checkedItems.has(item.id) ? 'completed' : ''}`}
                    role="listitem"
                  >
                    <label className="check-label">
                      <input
                        type="checkbox"
                        checked={checkedItems.has(item.id)}
                        onChange={() => toggleItem(item.id)}
                        aria-label={item.task}
                      />
                      <span className="checkmark"></span>
                      <span className="task-text">{item.task}</span>
                    </label>
                    <span className="category-tag" title={item.category}>
                      {CATEGORY_ICONS[item.category] || '📌'} {item.category}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </div>
  );
}
