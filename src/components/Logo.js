/*
  File: Logo.js
  Student: Nawriz Ibrahim
  StudentID: 301161181
  Date: 2025-09-26
  Description: Custom PNG logo + brand name.
*/
export default function Logo() {
  return (
    <div className="logo" aria-label="Site logo">
      <img 
        src="/assets/logo.svg" 
        alt="Nawriz Ibrahim Logo"
        width="40"
        height="40"
      />
      <span className="brand">Nawriz Ibrahim</span>
    </div>
  );
}
