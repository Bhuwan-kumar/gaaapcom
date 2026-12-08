export default function Logo({ light = false }) {
  return (
    <span className={`brand ${light ? 'brand--light' : ''}`}>
      <span className="brand-name">Northbridge</span>
      <span className="brand-sub">&amp; Co. · Chartered Accountants</span>
    </span>
  );
}
