import { BookOpen, BrainCircuit, CalendarDays, ChartNoAxesCombined, CircleHelp, GraduationCap, LayoutDashboard, Megaphone, Settings, Users } from 'lucide-react';

const groups = [
  { label: 'WORKSPACE', items: [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'library', label: 'Academic library', icon: BookOpen, badge: 'New' },
    { id: 'ai', label: 'AI tutor', icon: BrainCircuit },
    { id: 'assignments', label: 'Assignments', icon: CalendarDays },
    { id: 'notices', label: 'Notices', icon: Megaphone },
  ]},
  { label: 'INSTITUTION', items: [
    { id: 'courses', label: 'My courses', icon: GraduationCap },
    { id: 'community', label: 'Community', icon: Users },
    { id: 'progress', label: 'My progress', icon: ChartNoAxesCombined },
  ]},
];

export default function Sidebar({ active, onNavigate, open, onClose }) {
  return <>
    {open && <button className="mobile-scrim" aria-label="Close navigation" onClick={onClose} />}
    <aside className={`sidebar ${open ? 'sidebar-open' : ''}`}>
      <div className="brand"><div className="brand-mark"><GraduationCap size={21} /></div><span>loopdesk</span><span className="brand-dot">.</span></div>
      <div className="institution-switch"><div className="institution-avatar">R</div><div className="institution-copy"><strong>Rajasthan Institute</strong><span>College workspace</span></div><span className="switch-chevron">⌄</span></div>
      <nav className="side-nav" aria-label="Main navigation">
        {groups.map(group => <div className="nav-group" key={group.label}><p className="nav-heading">{group.label}</p>{group.items.map(item => { const Icon = item.icon; return <button key={item.id} className={`nav-item ${active === item.id ? 'active' : ''}`} onClick={() => { onNavigate(item.id); onClose?.(); }}><Icon size={18} strokeWidth={1.8} /><span>{item.label}</span>{item.badge && <small>{item.badge}</small>}</button>; })}</div>)}
      </nav>
      <div className="sidebar-bottom"><button className="nav-item" onClick={() => onNavigate('settings')}><Settings size={18}/><span>Settings</span></button><button className="nav-item" onClick={() => onNavigate('help')}><CircleHelp size={18}/><span>Help & support</span></button><div className="profile-mini"><div className="avatar avatar-user">KS</div><div><strong>Krishna S.</strong><span>Student account</span></div><span className="more-dots">···</span></div></div>
    </aside>
  </>;
}
