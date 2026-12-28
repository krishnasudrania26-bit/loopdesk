import { Bell, ChevronDown, Menu, Search } from 'lucide-react';
export default function Topbar({ onMenu, title }) {
  return <header className="topbar"><div className="topbar-left"><button className="icon-button mobile-menu" onClick={onMenu} aria-label="Open navigation"><Menu size={20}/></button><div className="breadcrumb">Workspace <span>/</span> <strong>{title}</strong></div></div><div className="topbar-actions"><button className="search-trigger"><Search size={17}/><span>Search anything...</span><kbd>⌘ K</kbd></button><button className="icon-button notification-button" aria-label="Notifications"><Bell size={19}/><i/></button><div className="topbar-avatar">KS <ChevronDown size={13}/></div></div></header>;
}
