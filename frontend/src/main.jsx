import React, { useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Activity, ArrowDownToLine, ArrowUpFromLine, ChevronRight, CircleHelp, Code2, GitBranch, Layers3, List, Moon, RotateCcw, Search, Sun, Zap } from 'lucide-react';
import './styles.css';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const STRUCTURES = {
  stack: { label: 'Stack', icon: Layers3, tagline: 'Last in, first out', operations: [['push', 'Push', true], ['pop', 'Pop'], ['peek', 'Peek'], ['display', 'Display']], complexity: { push: 'O(1)', pop: 'O(1)', peek: 'O(1)', display: 'O(n)' } },
  queue: { label: 'Queue', icon: List, tagline: 'First in, first out', operations: [['enqueue', 'Enqueue', true], ['dequeue', 'Dequeue'], ['front', 'Front'], ['display', 'Display']], complexity: { enqueue: 'O(1)', dequeue: 'O(n)', front: 'O(1)', display: 'O(n)' } },
  'linked-list': { label: 'Linked List', icon: GitBranch, tagline: 'Nodes connected by pointers', operations: [['insert', 'Insert', true], ['delete', 'Delete'], ['search', 'Search'], ['traverse', 'Traverse']], complexity: { insert: 'O(n)', delete: 'O(n)', search: 'O(n)', traverse: 'O(n)' } },
};

function App() {
  const [structure, setStructure] = useState('stack');
  const [states, setStates] = useState({ stack: { items: [] }, queue: { items: [] }, 'linked-list': { items: [] } });
  const [input, setInput] = useState('');
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(false);
  const [notice, setNotice] = useState({ type: '', text: '' });
  const [dark, setDark] = useState(true);
  const [lastOp, setLastOp] = useState('Ready');
  const [lastComplexity, setLastComplexity] = useState('—');
  const current = STRUCTURES[structure];
  const items = states[structure].items;
  const Icon = current.icon;

  const prompt = useMemo(() => structure === 'linked-list' ? 'Value or target' : 'Value to add', [structure]);

  function switchStructure(next) {
    setStructure(next); setInput(''); setNotice({ type: '', text: '' }); setLastOp('Ready'); setLastComplexity('—');
  }

  async function operate(operation) {
    setLoading(true); setNotice({ type: '', text: '' });
    try {
      const response = await fetch(`${API_URL}/api/operate`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ structure, operation, value: input, state: states[structure] }) });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Operation failed');
      setStates((prev) => ({ ...prev, [structure]: data.state }));
      setHistory((prev) => [{ label: `${current.label} · ${operation}`, message: data.message, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }, ...prev].slice(0, 7));
      setNotice({ type: 'success', text: data.message }); setLastOp(operation); setLastComplexity(data.complexity); setInput('');
    } catch (error) { setNotice({ type: 'error', text: error.message }); }
    finally { setLoading(false); }
  }

  function reset() { setStates((prev) => ({ ...prev, [structure]: { items: [] } })); setHistory([]); setNotice({ type: 'success', text: `${current.label} reset.` }); setLastOp('Reset'); setLastComplexity('—'); }

  return <div className={dark ? 'app dark' : 'app'}>
    <header className="topbar"><div className="brand"><div className="brand-mark"><Activity size={19} /></div><div><strong>DSA<span>Visualizer</span></strong><small>DATA STRUCTURE PLAYGROUND</small></div></div><div className="top-actions"><div className="status-pill"><span className="status-dot" /> API ready</div><button className="icon-btn" onClick={() => setDark((v) => !v)} aria-label="Toggle theme">{dark ? <Sun size={18} /> : <Moon size={18} />}</button></div></header>
    <main className="shell">
      <section className="hero"><div><div className="eyebrow"><Zap size={14} /> INTERACTIVE LEARNING LAB</div><h1>Make algorithms <em>visible.</em></h1><p>Explore the mechanics behind classic data structures with live operations, state, and complexity.</p></div><div className="hero-orb"><div className="orb-grid" /><span>DSA<br /><b>01</b></span></div></section>
      <div className="structure-tabs">{Object.entries(STRUCTURES).map(([key, data]) => { const TabIcon = data.icon; return <button key={key} className={structure === key ? 'tab active' : 'tab'} onClick={() => switchStructure(key)}><TabIcon size={17} /><span>{data.label}</span><small>{data.tagline}</small></button>; })}</div>
      <div className="dashboard-grid">
        <section className="panel workspace"><div className="panel-head"><div><div className="section-kicker">LIVE VISUALIZATION</div><h2><Icon size={21} /> {current.label}<span className="muted"> / {current.tagline}</span></h2></div><button className="reset-btn" onClick={reset}><RotateCcw size={14} /> Reset</button></div>
          <div className="visual-stage">{items.length === 0 ? <div className="empty-state"><div className="empty-icon"><CircleHelp size={21} /></div><strong>Your {current.label.toLowerCase()} is empty</strong><span>Run an operation to see the structure come alive.</span></div> : structure === 'linked-list' ? <div className="linked-flow">{items.map((item, index) => <React.Fragment key={`${item}-${index}`}><div className="node-card"><span className="node-index">NODE {String(index + 1).padStart(2, '0')}</span><strong>{item}</strong><small>{index === items.length - 1 ? 'null' : 'next →'}</small></div>{index < items.length - 1 && <ChevronRight className="pointer" size={24} />}</React.Fragment>)}</div> : <div className={structure === 'stack' ? 'stack-flow' : 'queue-flow'}>{items.map((item, index) => <div className="value-card" key={`${item}-${index}`}><span>{structure === 'stack' ? `TOP · ${items.length - index}` : index === 0 ? 'FRONT' : index === items.length - 1 ? 'REAR' : `#${index + 1}`}</span><strong>{item}</strong></div>)}</div>}</div>
          <div className="direction-note">{structure === 'stack' ? <><ArrowDownToLine size={15} /> LIFO · newest items leave first</> : structure === 'queue' ? <><ArrowUpFromLine size={15} /> FIFO · oldest items leave first</> : <><GitBranch size={15} /> HEAD · nodes point toward NULL</>}</div>
        </section>
        <aside className="panel controls"><div className="section-kicker">CONTROL DECK</div><h2>Run an operation</h2><p className="panel-copy">Send your current state to the Python algorithm engine.</p><label className="input-label">{prompt}<input value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && current.operations[0] && operate(current.operations[0][0])} placeholder={structure === 'linked-list' ? 'e.g. 42' : 'e.g. 42'} /></label><div className="operation-grid">{current.operations.map(([op, label, primary]) => <button key={op} disabled={loading} onClick={() => operate(op)} className={primary ? 'operation primary' : 'operation'}><span>{label}</span><kbd>{current.complexity[op]}</kbd></button>)}</div>{notice.text && <div className={`notice ${notice.type}`}>{notice.type === 'error' ? '!' : '✓'} {notice.text}</div>}<div className="complexity-card"><div><span>LAST OPERATION</span><strong>{lastOp}</strong></div><div className="complexity-value"><span>TIME COMPLEXITY</span><strong>{lastComplexity}</strong></div></div></aside>
      </div>
      <div className="lower-grid"><section className="panel history"><div className="panel-head"><div><div className="section-kicker">ACTIVITY LOG</div><h2>Operation history</h2></div><span className="count-badge">{history.length} events</span></div>{history.length === 0 ? <div className="history-empty">Your recent operations will appear here.</div> : <div className="history-list">{history.map((entry, i) => <div className="history-row" key={`${entry.time}-${i}`}><span className="history-number">{String(i + 1).padStart(2, '0')}</span><div><strong>{entry.label}</strong><p>{entry.message}</p></div><time>{entry.time}</time></div>)}</div>}</section><section className="panel guide"><div className="section-kicker">QUICK REFERENCE</div><h2><Code2 size={19} /> Complexity guide</h2><div className="guide-list"><div><b>O(1)</b><span>Constant — same effort every time</span></div><div><b>O(n)</b><span>Linear — scans each item once</span></div></div><div className="tip"><Search size={15} /><span>Try <b>Search</b> on a linked list to see a linear traversal in action.</span></div></section></div>
    </main>
    <footer><span>DSA VISUALIZER · BUILT FOR CURIOUS MINDS</span><span>Project Owner & Director: <b>HABIB</b> · Planning: <b>OpenAI ChatGPT</b> · Implementation: <b>OpenAI Codex</b></span></footer>
  </div>;
}

createRoot(document.getElementById('root')).render(<App />);
