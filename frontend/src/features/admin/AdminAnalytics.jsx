import {
  Bar, BarChart, CartesianGrid, Cell, Legend, Line, LineChart, Pie, PieChart,
  ResponsiveContainer, Tooltip, XAxis, YAxis
} from 'recharts';

const COLORS = ['#047857', '#0f766e', '#2563eb', '#d97706', '#7c3aed', '#dc2626', '#64748b'];
const currency = value => `৳${Number(value || 0).toLocaleString('en-BD')}`;
const cardClass = 'bg-white rounded-2xl border border-neutral-200 shadow-xs p-5 min-w-0';

function ChartCard({ title, children, empty }) {
  return <section className={cardClass}>
    <h3 className="font-bold text-sm text-neutral-900 mb-4">{title}</h3>
    {empty ? <div className="h-64 grid place-items-center text-sm text-neutral-500 text-center px-4">No data available for this chart yet.</div> : children}
  </section>;
}

function Donut({ data, nameKey = 'status' }) {
  return <ResponsiveContainer width="100%" height={260}>
    <PieChart>
      <Pie data={data} dataKey="count" nameKey={nameKey} innerRadius="53%" outerRadius="78%" paddingAngle={3} label={({ name, value }) => `${name}: ${value}`}>
        {data.map((item, index) => <Cell key={`${item[nameKey]}-${index}`} fill={COLORS[index % COLORS.length]} />)}
      </Pie>
      <Tooltip />
    </PieChart>
  </ResponsiveContainer>;
}

export default function AdminAnalytics({ data, loading, error, onRetry }) {
  if (loading) return <div className={`${cardClass} py-16 text-center text-sm text-neutral-500`} role="status">Loading analytics…</div>;
  if (error) return <div className={`${cardClass} py-12 text-center`}>
    <p className="text-sm text-red-700 mb-4">{error}</p>
    <button onClick={onRetry} className="px-4 py-2 text-xs font-bold bg-neutral-900 text-white rounded-xl">Try again</button>
  </div>;
  if (!data) return null;

  const has = key => Array.isArray(data[key]) && data[key].length > 0;
  const axisDate = value => value.slice(5);
  return <div className="space-y-4">
    <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
      <ChartCard title="Bookings by Status" empty={!has('bookingsByStatus')}>
        {has('bookingsByStatus') && <Donut data={data.bookingsByStatus} />}
      </ChartCard>
      <ChartCard title="Bookings Over Time · Latest 14 Days" empty={!has('bookingsPerDay')}>
        {has('bookingsPerDay') && <ResponsiveContainer width="100%" height={260}><LineChart data={data.bookingsPerDay} margin={{ top: 8, right: 12, left: 0, bottom: 4 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e5e5" /><XAxis dataKey="date" tickFormatter={axisDate} tick={{ fontSize: 11 }} /><YAxis allowDecimals={false} tick={{ fontSize: 11 }} /><Tooltip labelFormatter={value => `Date: ${value}`} /><Line type="monotone" dataKey="count" name="Bookings" stroke="#047857" strokeWidth={2.5} dot={{ r: 3 }} isAnimationActive={false} />
        </LineChart></ResponsiveContainer>}
      </ChartCard>
      <div className="xl:col-span-2"><ChartCard title="Gross Value vs Commission" empty={!has('revenuePerDay')}>
        {has('revenuePerDay') && <ResponsiveContainer width="100%" height={300}><BarChart data={data.revenuePerDay} margin={{ top: 8, right: 12, left: 8, bottom: 4 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e5e5" /><XAxis dataKey="date" tickFormatter={axisDate} tick={{ fontSize: 11 }} /><YAxis tickFormatter={currency} tick={{ fontSize: 11 }} /><Tooltip labelFormatter={value => `Date: ${value}`} formatter={value => currency(value)} /><Legend /><Bar dataKey="grossValue" name="Gross booking value" fill="#0f766e" radius={[4, 4, 0, 0]} isAnimationActive={false} /><Bar dataKey="platformCommission" name="Platform commission" fill="#d97706" radius={[4, 4, 0, 0]} isAnimationActive={false} />
        </BarChart></ResponsiveContainer>}
      </ChartCard></div>
      <ChartCard title="Bookings by Service Category" empty={!has('bookingsByCategory')}>
        {has('bookingsByCategory') && <ResponsiveContainer width="100%" height={Math.max(260, data.bookingsByCategory.length * 42)}><BarChart data={data.bookingsByCategory} layout="vertical" margin={{ top: 4, right: 16, left: 12, bottom: 4 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e5e5" /><XAxis type="number" allowDecimals={false} tick={{ fontSize: 11 }} /><YAxis type="category" dataKey="category" width={120} tick={{ fontSize: 11 }} /><Tooltip /><Bar dataKey="count" name="Bookings" fill="#047857" radius={[0, 4, 4, 0]} isAnimationActive={false} />
        </BarChart></ResponsiveContainer>}
      </ChartCard>
      <ChartCard title="Provider Status" empty={!has('providersByStatus')}>
        {has('providersByStatus') && <Donut data={data.providersByStatus} />}
      </ChartCard>
      <ChartCard title="Complaint Status" empty={!has('complaintsByStatus')}>
        {has('complaintsByStatus') && <Donut data={data.complaintsByStatus} />}
      </ChartCard>
    </div>
  </div>;
}
