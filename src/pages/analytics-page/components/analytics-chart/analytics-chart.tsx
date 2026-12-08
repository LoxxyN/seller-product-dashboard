import { Card } from '@heroui/react'
import { useMemo } from 'react'
import {
	Area,
	AreaChart,
	CartesianGrid,
	createHorizontalChart,
	ResponsiveContainer,
	Tooltip,
	XAxis,
	YAxis,
} from 'recharts'
import './analytics-chart.css'
import { ChartTooltip } from './chart-tooltip'
import { toChartData } from './toChartData'

export type SaleRow = {
	id: string
	sale_date: string
	revenue_amount: number
	orders_count: number
}

export type ChartPoint = {
	label: string
	tooltipDate: string
	revenueK: number
	revenue: number
	orders: number
}

const showDayCount = 5

const ACCENT = '#4f46e5'
const TICK = '#6b7280'

const Typed = createHorizontalChart<ChartPoint, string, number>()({
	Area,
	AreaChart,
	XAxis,
	YAxis,
	Tooltip,
})

export function AnalyticsChart({ rows }: { rows: SaleRow[] }) {
	const data = useMemo(() => toChartData(rows), [rows])

	const ticks = useMemo(
		() =>
			data
				.filter((_, i) => i % showDayCount === 0 || i === data.length - 1)
				.map(p => p.label),
		[data],
	)

	return (
		<Card>
			<div className='flex items-center justify-between'>
				<h3 className='font-medium'>
					Выручка по дням{' '}
					<span className='text-sm text-muted'>тыс. ₽ в день</span>
				</h3>
				<span className='flex items-center gap-2 text-sm text-muted'>
					<span className='h-0.5 w-4 bg-accent' /> Выручка
				</span>
			</div>

			<div className='revenue-chart h-55'>
				<ResponsiveContainer width='100%' height='100%'>
					<Typed.AreaChart
						data={data}
						margin={{ top: 8, right: 12, bottom: 0, left: 0 }}
					>
						<CartesianGrid vertical={false} stroke={ACCENT} />
						<Typed.XAxis
							dataKey='label'
							ticks={ticks}
							interval={0}
							axisLine={false}
							tickLine={false}
							tick={{ fontSize: 12, fill: TICK }}
						/>
						<Typed.YAxis
							domain={[0, (max: number) => Math.ceil(max / 50) * 50]}
							axisLine={false}
							tickLine={false}
							width={32}
							tick={{ fontSize: 12, fill: TICK }}
						/>
						<Typed.Tooltip
							content={<ChartTooltip />}
							cursor={{
								stroke: ACCENT,
								strokeDasharray: '3 3',
								strokeOpacity: 0.4,
							}}
						/>
						<Typed.Area
							type='monotone'
							dataKey='revenueK'
							stroke={ACCENT}
							strokeWidth={2}
							fill={ACCENT}
							dot={false}
							activeDot={{ r: 3, stroke: ACCENT }}
							animationBegin={200}
							animationDuration={1300}
						/>
					</Typed.AreaChart>
				</ResponsiveContainer>
			</div>
		</Card>
	)
}
