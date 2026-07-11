/**
 * EmergencyKit Component
 *
 * Displays the AI-generated emergency kit with cost estimates in INR,
 * item categories, and substitute recommendations.
 */

import { useState } from 'react';
import type { EmergencyKitData } from '../types';
import './EmergencyKit.css';

interface EmergencyKitProps {
  kit: EmergencyKitData;
}

const CATEGORY_ICONS: Record<string, string> = {
  medical: '💊',
  food: '🍞',
  tools: '🔧',
  documents: '📄',
  clothing: '👕',
};

export default function EmergencyKit({ kit }: EmergencyKitProps) {
  const [showSubstitutes, setShowSubstitutes] = useState<Set<number>>(() => new Set());

  const toggleSubstitute = (index: number) => {
    setShowSubstitutes((prev) => {
      const next = new Set(prev);
      if (next.has(index)) next.delete(index);
      else next.add(index);
      return next;
    });
  };

  // Group by category
  const grouped = kit.items.reduce<Record<string, typeof kit.items>>((acc, item) => {
    if (!acc[item.category]) acc[item.category] = [];
    acc[item.category].push(item);
    return acc;
  }, {});

  return (
    <div className="emergency-kit">
      <div className="kit-header">
        <h2>🎒 Emergency Kit Builder</h2>
        <div className="total-cost">
          <span className="cost-label">Estimated Total</span>
          <span className="cost-value">₹{kit.totalEstimatedCost.toLocaleString('en-IN')}</span>
        </div>
      </div>

      <div className="kit-categories">
        {Object.entries(grouped).map(([category, items]) => (
          <div key={category} className="kit-category">
            <h3 className="category-title">
              {CATEGORY_ICONS[category] || '📦'} {category.charAt(0).toUpperCase() + category.slice(1)}
            </h3>
            <ul className="kit-items">
              {items.map((item, idx) => {
                const globalIdx = kit.items.indexOf(item);
                return (
                  <li key={idx} className="kit-item">
                    <div className="item-main">
                      <span className="item-name">{item.name}</span>
                      <span className="item-cost">₹{item.estimatedCost}</span>
                    </div>
                    {item.substitute && (
                      <button
                        className="substitute-toggle"
                        onClick={() => toggleSubstitute(globalIdx)}
                        aria-expanded={showSubstitutes.has(globalIdx)}
                        aria-label={showSubstitutes.has(globalIdx) ? `Hide alternative for ${item.name}` : `Show alternative for ${item.name}`}
                      >
                        🔄 {showSubstitutes.has(globalIdx) ? 'Hide' : 'Show'} Alternative
                      </button>
                    )}
                    {showSubstitutes.has(globalIdx) && (
                      <div className="substitute-info" role="note">
                        💡 <strong>Alternative:</strong> {item.substitute}
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
