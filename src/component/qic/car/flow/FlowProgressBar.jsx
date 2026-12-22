const FlowProgressBar = ({ percent = 0 }) => (
  <div className="progress">
    <div className="scale-progress">
      <div className="green" style={{ width: `${percent}%` }} />
    </div>
  </div>
);

export default FlowProgressBar;
