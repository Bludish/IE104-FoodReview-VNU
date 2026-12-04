import { Children, isValidElement, useEffect, useId, useRef, useState } from "react";
import "./Select.css";
import { Icon } from "./Icon";

export function Select({
  value, onChange, children, disabled = false, label,
  multiple = false, placeholder, inline = false, ordered = false, required = false,
}) {
  const options = Children.toArray(children).flatMap(child =>
    isValidElement(child)
      ? [{ value: String(child.props.value), label: child.props.children }] : [],
  );
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const root = useRef(null);
  const trigger = useRef(null);
  const id = useId();
  const isSelected = (option) => multiple ? value.includes(option.value) : option.value === value;
  const selected = options.findIndex(isSelected);
  const firstChoice = ordered && options.find((option) => option.value === value[0]);
  let summary = options[selected]?.label ?? options[0]?.label;
  if (multiple) {
    summary = value.length ? `Đã chọn ${value.length} mục` : placeholder;
    if (firstChoice) {
      summary = value.length === 1 ? firstChoice.label : `${firstChoice.label} · +${value.length - 1}`;
    }
  }
  const expanded = open && !disabled && options.length > 0;
  const search = useRef({ text: "", time: 0 });

  useEffect(() => {
    if (!open) return;
    const close = (event) => {
      if (!root.current?.contains(event.target)) setOpen(false);
    };
    // Closing an inline list on pointerdown would move the next control before its click lands.
    const eventType = inline ? "click" : "pointerdown";
    document.addEventListener(eventType, close);
    return () => document.removeEventListener(eventType, close);
  }, [inline, open]);
  useEffect(() => {
    if (open) root.current?.querySelector(`[data-index="${active}"]`)?.scrollIntoView({ block: "nearest" });
  }, [active, open]);

  const choose = (index) => {
    const option = options[index];
    if (!option) return;
    if (multiple) {
      onChange(isSelected(option)
        ? value.filter(item => item !== option.value)
        : [...value, option.value]);
    } else {
      onChange(option.value);
      setOpen(false);
    }
    trigger.current?.focus();
  };
  const onKeyDown = (event) => {
    if (event.key === "Tab") setOpen(false);
    if (event.key === "Escape" && open) {
      event.preventDefault(); event.stopPropagation(); setOpen(false); return;
    }
    if (["ArrowDown", "ArrowUp", "Home", "End"].includes(event.key)) {
      if (!options.length) return;
      event.preventDefault();
      setOpen(true);
      setActive(event.key === "Home" ? 0 : event.key === "End" ? options.length - 1
        : !open ? Math.max(0, selected)
        : (active + (event.key === "ArrowDown" ? 1 : -1) + options.length) % options.length);
    } else if ((event.key === "Enter" || event.key === " ") && open) {
      event.preventDefault(); choose(active);
    } else if (event.key.length === 1 && !event.ctrlKey && !event.metaKey && event.key !== " ") {
      const now = Date.now();
      search.current.text = (now - search.current.time < 700 ? search.current.text : "") + event.key.toLocaleLowerCase();
      search.current.time = now;
      const index = options.findIndex(option => String(option.label).toLocaleLowerCase().startsWith(search.current.text));
      if (index >= 0) { event.preventDefault(); setOpen(true); setActive(index); }
    }
  };

  return (
    <div ref={root} className="select-control" data-open={expanded} data-inline={inline}
      onBlur={event => { if (!inline && !event.currentTarget.contains(event.relatedTarget)) setOpen(false); }}>
      <button ref={trigger} type="button" className="select-trigger" role="combobox"
        aria-label={label} aria-describedby={`${id}-value`}
        aria-required={required || undefined} aria-haspopup="listbox" aria-expanded={expanded}
        aria-controls={expanded ? `${id}-list` : undefined}
        aria-activedescendant={expanded && options[active] ? `${id}-${active}` : undefined}
        disabled={disabled || options.length === 0} onKeyDown={onKeyDown}
        onClick={() => { setActive(Math.max(0, selected)); setOpen(!open); }}>
        <span id={`${id}-value`} className="select-value">{summary}</span>
        <span className="dropdown-arrow" aria-hidden="true"><Icon name="chevron" size={16} className="dropdown-chevron" /></span>
      </button>
      {expanded && (
        <div id={`${id}-list`} className="select-options" role="listbox" aria-label={label}
          aria-multiselectable={multiple || undefined}>
          {options.map((option, index) => (
            <div key={option.value} id={`${id}-${index}`} role="option"
              aria-selected={isSelected(option)} data-index={index} data-active={index === active}
              aria-describedby={ordered && isSelected(option) ? `${id}-priority-${index}` : undefined}
              className="select-option" onPointerMove={() => setActive(index)}
              onMouseDown={event => event.preventDefault()} onClick={() => choose(index)}>
              <span className="select-check" aria-hidden="true">
                {isSelected(option) ? (ordered ? value.indexOf(option.value) + 1 : "✓") : ""}
              </span>
              {ordered && isSelected(option) && <span hidden id={`${id}-priority-${index}`}>Ưu tiên {value.indexOf(option.value) + 1}</span>}
              <span>{option.label}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
