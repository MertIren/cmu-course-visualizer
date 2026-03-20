export function Legend() {
  return (
    <div className="legend">
      <div className="legend-title">Guide</div>
      <div className="legend-row">
        <svg width="28" height="12" className="legend-svg">
          <line x1="0" y1="6" x2="28" y2="6" stroke="#5B8FF9" strokeWidth="1.5" />
        </svg>
        <span>Required prereq</span>
      </div>
      <div className="legend-row">
        <svg width="28" height="12" className="legend-svg">
          <line
            x1="0"
            y1="6"
            x2="28"
            y2="6"
            stroke="#F59E0B"
            strokeWidth="1.5"
            strokeDasharray="5,4"
          />
        </svg>
        <span>OR alternative</span>
      </div>
      <div className="legend-row">
        <svg width="28" height="12" className="legend-svg">
          <line
            x1="0"
            y1="6"
            x2="28"
            y2="6"
            stroke="#3A3A5E"
            strokeWidth="1.2"
            strokeDasharray="4,6"
          />
        </svg>
        <span>Postrequisite</span>
      </div>
      <div className="legend-divider" />
      <div className="legend-hint">Click node → details</div>
      <div className="legend-hint">Dbl-click → expand</div>
    </div>
  )
}
