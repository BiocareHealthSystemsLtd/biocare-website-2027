/** The logo's ECG line, full width at any screen size. Used once, under the header. */
export function EcgLine() {
  return (
    <svg aria-hidden="true" height="20" width="100%" className="block overflow-hidden">
      <svg x="43.75%" overflow="visible">
        <path
          d="M-4000 13H8l6-10 8 16 6-12 5 6H4000"
          fill="none"
          strokeWidth="1.5"
          className="stroke-ecg-red"
        />
      </svg>
    </svg>
  )
}
