import dayjs from 'dayjs';
export default function Calendar({ month, total, onMonthChange }) { return <section className="month-head"><div><h2>{dayjs(`${month}-01`).format('MMMM YYYY')}</h2><small>{total} task{total !== 1 ? 's' : ''} planned</small></div><input type="month" value={month} onChange={(event) => onMonthChange(event.target.value)} /></section>; }
