import { FiLogOut } from 'react-icons/fi';

export default function Navbar({ profile, onLogout }) {
  return <aside><div className="brand"><b>✓</b> TaskFlow</div><div className="user-chip"><span>{profile?.full_name?.slice(0, 2).toUpperCase() || 'TF'}</span><div><strong>{profile?.full_name || 'My workspace'}</strong><small>Personal plan</small></div></div><nav><a className="active">▦ Overview</a><a>✓ My tasks</a><a>▣ Calendar</a></nav><div className="side-bottom"><div className="user-line">{profile?.email}</div><button className="logout" onClick={onLogout}><FiLogOut /> Logout</button></div></aside>;
}
