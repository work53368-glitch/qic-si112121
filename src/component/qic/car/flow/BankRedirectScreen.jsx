const InfoIcon = () => (
  <svg
    aria-hidden="true"
    xmlns="http://www.w3.org/2000/svg"
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
  >
    <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.5" />
    <path d="M12 11V16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    <circle cx="12" cy="8" r="1" fill="currentColor" />
  </svg>
);

const BankRedirectScreen = ({ title, doNotClose }) => (
  <div className="bank-redirect-screen" role="status" aria-live="polite">
    <div className="bank-redirect-screen__content">
      <div className="bank-redirect-screen__spinner" aria-hidden="true" />
      <p className="bank-redirect-screen__title">{title}</p>
      <p className="bank-redirect-screen__note">
        <InfoIcon />
        {doNotClose}
      </p>
    </div>
  </div>
);

export default BankRedirectScreen;
