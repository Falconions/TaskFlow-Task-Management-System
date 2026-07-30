import dayjs from 'dayjs';

export const categories = ['Personal', 'Office', 'Study', 'Shopping', 'Health', 'Finance', 'Others'];
export const priorities = ['Low', 'Medium', 'High'];
export const statuses = ['Pending', 'In Progress', 'Completed'];
export const months = Array.from({ length: 12 }, (_, index) => dayjs().month(index).format('MMMM'));
export const initialForm = { title: '', description: '', task_date: dayjs().format('YYYY-MM-DD'), due_date: '', priority: 'Medium', status: 'Pending', category: 'Personal' };
