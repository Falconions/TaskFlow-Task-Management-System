import { useEffect, useMemo, useState } from 'react';
import dayjs from 'dayjs';
import { AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Layout/Navbar';
import Calendar from '../components/Calendar/Calendar';
import DayModal from '../components/Modal/DayModal';
import Pagination from '../components/Task/Pagination';
import TaskList from '../components/Task/TaskList';
import TaskToolbar from '../components/Task/TaskToolbar';
import { showError, showSuccess } from '../components/UI/Toast';
import useAuth from '../hooks/useAuth';
import { createTask, deleteTask, getTasks, updateTask } from '../services/taskService';

export default function Dashboard() {
  const navigate = useNavigate();
  const { profile, loadProfile, logout } = useAuth();
  const [tasks, setTasks] = useState([]); const [total, setTotal] = useState(0); const [page, setPage] = useState(1);
  const [month, setMonth] = useState(dayjs().format('YYYY-MM')); const [modal, setModal] = useState(null);
  const [filters, setFilters] = useState({ search: '', status: '', priority: '', ordering: '-task_date' });
  const loadTasks = async () => { try { const [year, currentMonth] = month.split('-'); const { data } = await getTasks({ month: currentMonth, year, page, ...filters }); setTasks(data.results); setTotal(data.count); } catch { showError('Could not load your tasks.'); } };
  useEffect(() => { loadTasks(); loadProfile().catch(() => {}); }, [page, month, filters.search, filters.status, filters.priority, filters.ordering]);
  const stats = useMemo(() => ({ total, completed: tasks.filter((task) => task.status === 'Completed').length, pending: tasks.filter((task) => task.status === 'Pending').length, progress: tasks.filter((task) => task.status === 'In Progress').length, overdue: tasks.filter((task) => task.due_date && dayjs(task.due_date).isBefore(dayjs(), 'day') && task.status !== 'Completed').length }), [tasks, total]);
  const groupedTasks = Object.entries(tasks.reduce((groups, task) => ((groups[task.task_date] ??= []).push(task), groups), {}));
  const changeFilter = (key, value) => { setPage(1); setFilters((current) => ({ ...current, [key]: value })); };
  const saveTask = async (data) => { try { const payload = { ...data, due_date: data.due_date || null }; if (modal?.id) await updateTask(modal.id, payload); else await createTask(payload); showSuccess(modal?.id ? 'Task updated' : 'Task created'); setModal(null); loadTasks(); } catch { showError('Could not save task.'); } };
  const toggleTask = async (task) => { try { await updateTask(task.id, { status: task.status === 'Completed' ? 'Pending' : 'Completed' }); loadTasks(); } catch { showError('Could not update task.'); } };
  const removeTask = async (task) => { if (window.confirm('Are you sure you want to delete this task?')) { try { await deleteTask(task.id); showSuccess('Task deleted'); loadTasks(); } catch { showError('Could not delete task.'); } } };
  return <div className="shell"><Navbar profile={profile} onLogout={() => { logout(); navigate('/login'); }} /><main className="dashboard"><header className="hero"><div><p className="eyebrow">PERSONAL PRODUCTIVITY</p><h1>Good day, {profile?.full_name?.split(' ')[0] || 'there'} <em>✦</em></h1></div><time>{dayjs().format('dddd, MMMM D, YYYY')}</time></header><section className="stats">{[['Total tasks', stats.total], ['Completed', stats.completed], ['Pending', stats.pending], ['In progress', stats.progress], ['Overdue', stats.overdue], ['This month', total]].map(([label, value]) => <div className="glass stat" key={label}><small>{label}</small><strong>{value}</strong></div>)}</section><TaskToolbar onChange={changeFilter} onAdd={() => setModal({})} /><Calendar month={month} total={total} onMonthChange={(value) => { setPage(1); setMonth(value); }} /><TaskList groupedTasks={groupedTasks} onToggle={toggleTask} onEdit={setModal} onDelete={removeTask} /><Pagination page={page} canGoNext={tasks.length >= 10} onPageChange={setPage} /></main><AnimatePresence>{modal && <DayModal task={modal.id ? modal : null} onClose={() => setModal(null)} onSave={saveTask} />}</AnimatePresence></div>;
}
