export default function Stepper({ qty, label, onChange }) {
  return (
    <div className="qty">
      <button type="button" onClick={() => onChange(qty - 1)} aria-label={`Kurangi jumlah ${label}`}>&minus;</button>
      <output aria-label="Jumlah">{qty}</output>
      <button type="button" onClick={() => onChange(qty + 1)} aria-label={`Tambah jumlah ${label}`}>+</button>
    </div>
  );
}
