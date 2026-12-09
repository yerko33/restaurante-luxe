/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export function EclipseStar({ className = 'size-4 text-white' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 1C12.5 7.5 16.5 11.5 23 12C16.5 12.5 12.5 16.5 12 23C11.5 16.5 7.5 12.5 1 12C7.5 11.5 11.5 7.5 12 1Z" />
    </svg>
  );
}

export function EclipseLogoMark({ className = 'size-7 text-white' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <circle cx="20" cy="20" r="14" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="24" cy="17" r="10" fill="#131417" />
      <path
        d="M27 7C27.3 10.7 29.3 12.7 33 13C29.3 13.3 27.3 15.3 27 19C26.7 15.3 24.7 13.3 21 13C24.7 12.7 26.7 10.7 27 7Z"
        fill="currentColor"
      />
    </svg>
  );
}
