import './FieldTooltip.css';

type Props = { text: string };

export default function FieldTooltip({ text }: Props) {
  return (
    <span className="field-tooltip">
      <svg className="field-tooltip-icon" width="15" height="15" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="8" cy="8" r="7.25" stroke="currentColor" strokeWidth="1.5" />
        <text x="8" y="12.25" textAnchor="middle" fontSize="11" fontWeight="700" fill="currentColor" fontFamily="Inter, sans-serif">?</text>
      </svg>
      <span className="field-tooltip-popup">{text}</span>
    </span>
  );
}
