import { motion } from 'framer-motion';
import { FiX } from 'react-icons/fi';
import TaskForm from '../Task/TaskForm';

export default function DayModal({ task, onClose, onSave }) {
  return <div className="overlay"><motion.div initial={{ scale: .94, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="modal glass"><header><h2>{task ? 'Edit task' : 'Create a task'}</h2><button type="button" onClick={onClose}><FiX /></button></header><TaskForm task={task} onSubmit={onSave} onCancel={onClose} /></motion.div></div>;
}
