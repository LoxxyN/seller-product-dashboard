import type { ChartPoint } from './analytics-chart'

export const ChartTooltip = ({ active, payload }: any) => {
	if (!active || !payload?.length) return null
	const p = payload[0].payload as ChartPoint
	return (
		<div className='rounded-xl border border-separator bg-overlay px-3 py-2 shadow-overlay'>
			<div className='text-xs text-muted'>{p.tooltipDate}</div>
			<div className='text-sm font-medium'>
				{p.revenue.toLocaleString('ru-RU')} ₽
			</div>
			<div className='text-xs text-muted'>{p.orders} заказов</div>
		</div>
	)
}
