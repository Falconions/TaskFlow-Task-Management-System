import dayjs from 'dayjs';
import { FiCheck, FiEdit2, FiTrash2 } from 'react-icons/fi';

export default function TaskCard({ task, onToggle, onEdit, onDelete }) {
  return <article className={`task glass ${task.status === 'Completed' ? 'done' : ''}`}><button className="check" onClick={() => onToggle(task)}>{task.status === 'Completed' && <FiCheck />}</button><div className="task-main"><b>{task.title}</b><p>{task.description || 'No description'}</p></div><span className={`pill ${task.priority.toLowerCase()}`}>{task.priority}</span><span className="pill">{task.status}</span><span className="due">Due {task.due_date ? dayjs(task.due_date).format('MMM D') : '—'}</span><button onClick={() => onEdit(task)}><FiEdit2 /></button><button className="delete" onClick={() => onDelete(task)}><FiTrash2 /></button></article>;
}
