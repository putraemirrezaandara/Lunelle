// A labelled input with its error message underneath, for the account and tracking forms.
export default function Field({ name, label, error, hint, type = 'text', ac, mode, onBlur, defaultValue }) {
  const describedBy = `${name}-msg`;
  return (
    <div className={error ? 'field bad' : 'field'}>
      <label htmlFor={name}>{label}</label>
      <input
        id={name}
        name={name}
        type={type}
        autoComplete={ac}
        inputMode={mode}
        required
        defaultValue={defaultValue}
        aria-invalid={Boolean(error)}
        aria-describedby={describedBy}
        onBlur={onBlur}
      />
      <span className={error ? 'msg' : 'msg hint-line'} id={describedBy}>{error || hint}</span>
    </div>
  );
}
