import styles from './honeypot-field.module.scss';

// A form field that visitors never see. Spam bots usually fill every input in
// a form, so a value in this field tells the server the submission came from a bot.
export default function HoneypotField({ value, handleChange }) {
  return (
    <div className={styles['honeypot-field']} aria-hidden="true">
      <label htmlFor="contact-reference-code">Leave this field empty</label>
      <input
        id="contact-reference-code"
        name="contact_reference_code"
        type="text"
        tabIndex={-1}
        autoComplete="off"
        value={value}
        onChange={e => handleChange(e.target.value)}
      />
    </div>
  );
}
