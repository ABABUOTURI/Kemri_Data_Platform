import {
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  Area,
  AreaChart,
} from 'recharts'

const sampleData = [
  { name: 'Malaria', value: 120 },
  { name: 'HIV', value: 80 },
  { name: 'TB', value: 60 },
  { name: 'Influenza', value: 40 },
]

export function BarChartCard() {
  return (
    <ResponsiveContainer width="100%" height={240}>
      <BarChart data={sampleData}>
        <CartesianGrid strokeDasharray="3 3" vertical={false} />
        <XAxis dataKey="name" />
        <YAxis />
        <Tooltip />
        <Bar dataKey="value" fill="#2563eb" radius={[4, 4, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  )
}

export function LineChartCard() {
  return (
    <ResponsiveContainer width="100%" height={240}>
      <LineChart data={sampleData}>
        <CartesianGrid strokeDasharray="3 3" vertical={false} />
        <XAxis dataKey="name" />
        <YAxis />
        <Tooltip />
        <Line type="monotone" dataKey="value" stroke="#16a34a" strokeWidth={2} />
      </LineChart>
    </ResponsiveContainer>
  )
}

export function PieChartCard() {
  return (
    <ResponsiveContainer width="100%" height={240}>
      <PieChart>
        <Tooltip />
        <Pie
          data={sampleData}
          dataKey="value"
          nameKey="name"
          outerRadius={90}
          fill="#a855f7"
          stroke="#020817"
        />
      </PieChart>
    </ResponsiveContainer>
  )
}

export function AreaChartCard() {
  return (
    <ResponsiveContainer width="100%" height={240}>
      <AreaChart data={sampleData}>
        <defs>
          <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#2563eb" stopOpacity={0.8} />
            <stop offset="95%" stopColor="#2563eb" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" vertical={false} />
        <XAxis dataKey="name" />
        <YAxis />
        <Tooltip />
        <Area
          type="monotone"
          dataKey="value"
          stroke="#2563eb"
          fillOpacity={1}
          fill="url(#colorValue)"
        />
      </AreaChart>
    </ResponsiveContainer>
  )
}

