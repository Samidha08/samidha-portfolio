import { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { terminalCommands } from '../data/portfolio';

const PROMPT = 'visitor@samidha:~$';

const BOOT_LINES = [
  'samidha_portfolio v2.0 — terminal interface',
  'type \'help\' for available commands. press ` or esc to close.',
];

export default function Terminal() {
  const [open, setOpen] = useState(false);
  const [history, setHistory] = useState(BOOT_LINES.map((t) => ({ type: 'system', text: t })));
  const [input, setInput] = useState('');
  const [cmdHistory, setCmdHistory] = useState([]);
  const [historyIdx, setHistoryIdx] = useState(-1);
  const inputRef = useRef(null);
  const bottomRef = useRef(null);

  // Focus input when opened
  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 80);
  }, [open]);

  // Scroll to bottom on new output
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  // Keyboard shortcut: backtick or Escape
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === '`') { e.preventDefault(); setOpen((v) => !v); }
      if (e.key === 'Escape' && open) setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const run = useCallback((cmd) => {
    const trimmed = cmd.trim();
    const lower = trimmed.toLowerCase();

    setHistory((h) => [...h, { type: 'input', text: `${PROMPT} ${trimmed}` }]);
    if (trimmed) setCmdHistory((h) => [trimmed, ...h]);
    setHistoryIdx(-1);

    if (lower === 'clear') { setHistory([]); return; }
    if (lower === 'exit') { setOpen(false); return; }
    if (lower === 'history') {
      setHistory((h) => [
        ...h,
        ...cmdHistory.map((c, i) => ({ type: 'output', text: `  ${cmdHistory.length - i}  ${c}` })),
      ]);
      return;
    }
    if (lower === 'date') {
      setHistory((h) => [
        ...h,
        { type: 'output', text: new Date().toUTCString() },
        { type: 'output', text: 'timezone: Asia/Kolkata (IST, UTC+5:30)' },
        { type: 'output', text: 'current_status: actively building' },
      ]);
      return;
    }
    if (lower.startsWith('goto ')) {
      const section = lower.replace('goto ', '').trim();
      const el = document.getElementById(section);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
        setHistory((h) => [
          ...h,
          { type: 'output', text: `→ navigating to /${section}...` },
          { type: 'output', text: `✓ done` },
        ]);
      } else {
        setHistory((h) => [
          ...h,
          { type: 'error', text: `goto: no section '${section}'. try: about | skills | projects | experience | contact` },
        ]);
      }
      return;
    }

    const response = terminalCommands[lower];
    if (response) {
      const lines = response.split('\n');
      setHistory((h) => [...h, ...lines.map((l) => ({ type: 'output', text: l }))]);
    } else if (trimmed === '') {
      // noop
    } else {
      setHistory((h) => [
        ...h,
        { type: 'error', text: `command not found: ${trimmed}` },
        { type: 'error', text: `hint: type 'help' for available commands` },
      ]);
    }
  }, [cmdHistory]);

  const onKeyDown = (e) => {
    if (e.key === 'Enter') { run(input); setInput(''); }
    else if (e.key === 'ArrowUp') {
      e.preventDefault();
      const next = Math.min(historyIdx + 1, cmdHistory.length - 1);
      setHistoryIdx(next);
      setInput(cmdHistory[next] || '');
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      const next = Math.max(historyIdx - 1, -1);
      setHistoryIdx(next);
      setInput(next === -1 ? '' : cmdHistory[next]);
    } else if (e.key === 'Escape') {
      setOpen(false);
    } else if (e.key === 'Tab') {
      e.preventDefault();
      // simple tab completion
      const partial = input.toLowerCase();
      const allCmds = [...Object.keys(terminalCommands), 'clear', 'exit', 'history', 'date', 'goto'];
      const match = allCmds.find((c) => c.startsWith(partial) && c !== partial);
      if (match) setInput(match);
    }
  };

  const lineColor = (type) => {
    if (type === 'input') return 'rgba(255,255,255,0.9)';
    if (type === 'error') return '#ff6b6b';
    if (type === 'system') return '#818cf8';
    return 'rgba(255,255,255,0.6)';
  };

  return (
    <>
      {/* Floating toggle button */}
      <motion.button
        onClick={() => setOpen((v) => !v)}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.92 }}
        title="Open terminal (` or click)"
        style={{
          position: 'fixed',
          bottom: '2rem',
          right: '2rem',
          zIndex: 200,
          width: 52,
          height: 52,
          borderRadius: '50%',
          background: open
            ? 'rgba(129,140,248,0.15)'
            : 'rgba(5,5,18,0.95)',
          border: `1.5px solid ${open ? '#818cf8' : 'rgba(129,140,248,0.35)'}`,
          boxShadow: open
            ? '0 0 24px rgba(129,140,248,0.3), 0 4px 20px rgba(0,0,0,0.5)'
            : '0 0 14px rgba(129,140,248,0.12), 0 4px 20px rgba(0,0,0,0.5)',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transition: 'background 0.2s, border-color 0.2s, box-shadow 0.2s',
          backdropFilter: 'blur(12px)',
        }}
      >
        <AnimatePresence mode="wait" initial={false}>
          {open ? (
            <motion.span
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.15 }}
              style={{ color: '#818cf8', fontSize: '1rem', lineHeight: 1, fontFamily: 'monospace', fontWeight: 700 }}
            >
              ✕
            </motion.span>
          ) : (
            <motion.span
              key="icon"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
              transition={{ duration: 0.15 }}
              style={{ color: '#818cf8', lineHeight: 1 }}
            >
              <TerminalIcon />
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>

      {/* Terminal window */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="terminal"
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: 'spring', stiffness: 400, damping: 30 }}
            style={{
              position: 'fixed',
              bottom: '5.5rem',
              right: '2rem',
              zIndex: 199,
              width: 'min(520px, calc(100vw - 2rem))',
              borderRadius: 12,
              overflow: 'hidden',
              border: '1px solid rgba(129,140,248,0.18)',
              boxShadow: '0 0 60px rgba(129,140,248,0.06), 0 30px 60px rgba(0,0,0,0.7)',
              background: 'rgba(4,4,16,0.97)',
              backdropFilter: 'blur(24px)',
              transformOrigin: 'bottom right',
            }}
          >
            {/* Title bar */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 7,
                padding: '0.65rem 1rem',
                borderBottom: '1px solid rgba(255,255,255,0.05)',
                background: 'rgba(255,255,255,0.025)',
                userSelect: 'none',
              }}
            >
              {['#ff5f57', '#febc2e', '#28c840'].map((c, i) => (
                <div
                  key={c}
                  onClick={i === 0 ? () => setOpen(false) : undefined}
                  style={{
                    width: 11,
                    height: 11,
                    borderRadius: '50%',
                    background: c,
                    cursor: i === 0 ? 'pointer' : 'default',
                  }}
                />
              ))}
              <span
                style={{
                  marginLeft: 'auto',
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: '0.68rem',
                  color: 'rgba(255,255,255,0.25)',
                  letterSpacing: '0.05em',
                }}
              >
                samidha_portfolio — bash
              </span>
            </div>

            {/* Output area */}
            <div
              onClick={() => inputRef.current?.focus()}
              style={{
                height: 360,
                overflowY: 'auto',
                padding: '0.9rem 1.1rem',
                cursor: 'text',
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: '0.75rem',
                lineHeight: 1.75,
              }}
            >
              {history.map((item, i) => (
                <div
                  key={i}
                  style={{
                    color: lineColor(item.type),
                    whiteSpace: 'pre-wrap',
                    wordBreak: 'break-word',
                  }}
                >
                  {item.text}
                </div>
              ))}

              {/* Input line */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 7, marginTop: 4 }}>
                <span style={{ color: '#818cf8', flexShrink: 0, fontSize: '0.75rem' }}>
                  {PROMPT}
                </span>
                <input
                  ref={inputRef}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={onKeyDown}
                  spellCheck={false}
                  autoComplete="off"
                  autoCorrect="off"
                  style={{
                    background: 'none',
                    border: 'none',
                    outline: 'none',
                    color: 'rgba(255,255,255,0.9)',
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: '0.75rem',
                    flex: 1,
                    caretColor: '#818cf8',
                    minWidth: 0,
                  }}
                />
              </div>
              <div ref={bottomRef} />
            </div>

            {/* Quick commands bar */}
            <div
              style={{
                borderTop: '1px solid rgba(255,255,255,0.05)',
                padding: '0.5rem 1rem',
                display: 'flex',
                gap: '0.4rem',
                flexWrap: 'wrap',
                background: 'rgba(255,255,255,0.015)',
              }}
            >
              {['help', 'whoami', 'git log', 'cat skills.txt', 'npm run hire', 'ls'].map((cmd) => (
                <button
                  key={cmd}
                  onClick={() => { run(cmd); inputRef.current?.focus(); }}
                  style={{
                    background: 'rgba(129,140,248,0.05)',
                    border: '1px solid rgba(129,140,248,0.12)',
                    borderRadius: 3,
                    padding: '0.18rem 0.55rem',
                    color: 'rgba(255,255,255,0.4)',
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: '0.65rem',
                    cursor: 'pointer',
                    transition: 'all 0.15s',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = '#60a5fa';
                    e.currentTarget.style.borderColor = 'rgba(96,165,250,0.3)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = 'rgba(255,255,255,0.4)';
                    e.currentTarget.style.borderColor = 'rgba(129,140,248,0.12)';
                  }}
                >
                  {cmd}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function TerminalIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="4 17 10 11 4 5" />
      <line x1="12" y1="19" x2="20" y2="19" />
    </svg>
  );
}

// Keep these exports used by Skills/Experience/Contact/Projects
export const sectionTitle = {
  fontSize: 'clamp(2rem, 5vw, 3.5rem)',
  fontWeight: 800,
  color: '#ffffff',
  margin: '0.3rem 0 0.8rem',
  letterSpacing: '-0.03em',
  lineHeight: 1.1,
};

export const sectionSub = {
  fontSize: '1rem',
  color: 'rgba(255,255,255,0.45)',
  maxWidth: 480,
  lineHeight: 1.7,
  marginBottom: '3rem',
};

export function SectionLabel({ label }) {
  return (
    <p
      style={{
        fontFamily: "'JetBrains Mono', monospace",
        fontSize: '0.72rem',
        color: '#818cf8',
        letterSpacing: '0.2em',
        textTransform: 'uppercase',
        margin: '0 0 0.4rem',
      }}
    >
      // {label}
    </p>
  );
}
