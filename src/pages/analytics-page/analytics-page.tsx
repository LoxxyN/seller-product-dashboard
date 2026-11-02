import {
	AnalyticsCards,
	AnalyticsChart,
	AnalyticsHeadingPeriod,
} from './components'
import { useSales } from './model'

export const AnalyticsPage = () => {
	const { sales } = useSales()

	return (
		<>
			<div className='flex flex-col gap-4'>
				<AnalyticsHeadingPeriod />
				<AnalyticsCards />
				<AnalyticsChart rows={sales} />
			</div>
		</>
	)
}
