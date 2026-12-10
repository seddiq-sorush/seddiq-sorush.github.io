/** ⌘K palette behaviour. Loaded on first open by CommandPalette.astro. */

const dialog = document.getElementById('cmdk') as HTMLDialogElement;
const input = dialog.querySelector('input')!;
const options = Array.from(dialog.querySelectorAll<HTMLLIElement>('[role="option"]'));
const empty = dialog.querySelector<HTMLElement>('.empty')!;
const status = dialog.querySelector<HTMLElement>('[role="status"]')!;
let active = 0;
let returnFocus: HTMLElement | null = null;

const visible = () => options.filter((o) => !o.hidden);

function select(index: number) {
  const list = visible();
  if (!list.length) {
    input.removeAttribute('aria-activedescendant');
    return;
  }
  active = (index + list.length) % list.length;
  list.forEach((o, i) => o.setAttribute('aria-selected', String(i === active)));
  input.setAttribute('aria-activedescendant', list[active].id);
  list[active].scrollIntoView({ block: 'nearest' });
}

function filter() {
  const terms = input.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
  for (const o of options) {
    const text = o.textContent!.toLowerCase();
    o.hidden = !terms.every((t) => text.includes(t));
  }
  const count = visible().length;
  empty.hidden = count > 0;
  status.textContent = `${count} result${count === 1 ? '' : 's'}`;
  select(0);
}

async function run(option: HTMLLIElement) {
  const action = option.dataset.action!;
  close();
  if (action.startsWith('href:')) {
    const href = action.slice(5);
    if (href.startsWith('http')) window.open(href, '_blank', 'noopener');
    else location.href = href;
  } else if (action === 'copy-email') {
    const email = dialog.dataset.email!;
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      location.href = `mailto:${email}`;
    }
  } else if (action === 'download-resume') {
    const a = document.createElement('a');
    a.href = dialog.dataset.resume!;
    a.download = dialog.dataset.resumeName!;
    a.click();
  } else if (action === 'toggle-theme') {
    document.dispatchEvent(new CustomEvent('theme:toggle'));
  }
}

function close() {
  dialog.close();
}

dialog.addEventListener('close', () => returnFocus?.focus());
dialog.addEventListener('click', (e) => {
  if (e.target === dialog) return close(); // backdrop click
  const option = (e.target as Element).closest<HTMLLIElement>('[role="option"]');
  if (option) run(option);
});
input.addEventListener('input', filter);
input.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowDown') {
    e.preventDefault();
    select(active + 1);
  } else if (e.key === 'ArrowUp') {
    e.preventDefault();
    select(active - 1);
  } else if (e.key === 'Enter') {
    e.preventDefault();
    const option = visible()[active];
    if (option) run(option);
  }
});

export function openPalette() {
  if (dialog.open) return;
  returnFocus = document.activeElement as HTMLElement | null;
  input.value = '';
  filter();
  dialog.showModal();
  input.focus();
}
