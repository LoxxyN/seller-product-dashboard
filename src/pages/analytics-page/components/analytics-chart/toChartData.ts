import type { ChartPoint, SaleRow } from './analytics-chart'

const WEEKDAYS = ['вс', 'пн', 'вт', 'ср', 'чт', 'пт', 'сб']
const MONTHS = [
	'янв',
	'фев',
	'мар',
	'апр',
	'мая',
	'июн',
	'июл',
	'авг',
	'сен',
	'окт',
	'ноя',
	'дек',
]

export function toChartData(rows: SaleRow[]): ChartPoint[] {
	return rows
		.toSorted((a, b) => a.sale_date.localeCompare(b.sale_date))
		.map(r => {
			const [y, m, d] = r.sale_date.split('-').map(Number)
			const short = `${d} ${MONTHS[m - 1]}`
			return {
				label: short,
				tooltipDate: `${short}, ${WEEKDAYS[new Date(y, m - 1, d).getDay()]}`,
				revenueK: r.revenue_amount / 1000,
				revenue: r.revenue_amount,
				orders: r.orders_count,
			}
		})
}
