import dayjs from 'dayjs';
import EmptyState from '../UI/EmptyState';
import TaskCard from './TaskCard';

export default function TaskList({ groupedTasks, ...handlers }) {
  return <section className="task-list">{groupedTasks.length ? groupedTasks.map(([date, tasks]) => <div key={date}><h3>{dayjs(date).format('MMM D')} · {dayjs(date).format('dddd')}</h3>{tasks.map((task) => <TaskCard key={task.id} task={task} {...handlers} />)}</div>) : <EmptyState />}</section>;
}
