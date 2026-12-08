import { httpGet } from '@shared/api'
import { useQuery } from '@tanstack/react-query'

interface ISale {
	id: string
	sale_date: string
	revenue_amount: number
	orders_count: number
}

const EMPTY: ISale[] = []

const getSales = ({ signal }: { signal: AbortSignal }) =>
	httpGet<ISale[]>('/daily_sales', signal)

export const useSales = () => {
	const query = useQuery({
		queryKey: ['sales'],
		queryFn: getSales,
	})

	return { ...query, sales: query.data ?? EMPTY }
}
