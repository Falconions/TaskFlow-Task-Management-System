import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { categories, initialForm, priorities, statuses } from '../../constants/constants';

export default function TaskForm({ task, onSubmit, onCancel }) {
  const { register, handleSubmit, reset } = useForm({ defaultValues: task || initialForm });
  useEffect(() => reset(task || initialForm), [task, reset]);
  return <form onSubmit={handleSubmit(onSubmit)}><label className="full">Task title *<input required {...register('title')} /></label><label className="full">Description<textarea {...register('description')} /></label><div className="form-grid"><label>Task date *<input type="date" required {...register('task_date')} /></label><label>Due date<input type="date" {...register('due_date')} /></label><label>Priority<select {...register('priority')}>{priorities.map((item) => <option key={item}>{item}</option>)}</select></label><label>Status<select {...register('status')}>{statuses.map((item) => <option key={item}>{item}</option>)}</select></label></div><label>Category<select {...register('category')}>{categories.map((item) => <option key={item}>{item}</option>)}</select></label><footer><button type="button" className="plain" onClick={onCancel}>Cancel</button><button className="gold">Save task</button></footer></form>;
}
