import styles from "./SessionPlanner.module.css";

type Props = {
  id: string;
  label: string;
  options: string[];
  index: number;
  onChange: (index: number) => void;
};

/** Range slider that snaps to labelled stops; labels are clickable. */
export default function StepSlider({ id, label, options, index, onChange }: Props) {
  const last = options.length - 1;
  return (
    <>
      <label htmlFor={id} className={styles.label}>
        {label}
      </label>
      <input
        id={id}
        type="range"
        min={0}
        max={last}
        step={1}
        value={index}
        onChange={(e) => onChange(Number(e.target.value))}
        aria-valuetext={options[index]}
        className={styles.slider}
        style={{ "--fill": `${(index / last) * 100}%` } as React.CSSProperties}
      />
      <div className={styles.ticks} aria-hidden="true">
        {options.map((option, i) => (
          <button
            key={option}
            type="button"
            tabIndex={-1}
            className={i === index ? styles.tickActive : styles.tick}
            style={{ left: `${(i / last) * 100}%` }}
            onClick={() => onChange(i)}
          >
            {option}
          </button>
        ))}
      </div>
    </>
  );
}
