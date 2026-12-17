// diamo i tipi allo stato della fetch

import { useEffect, useState } from "react"


interface FetchState<T> {
    data: T | null
    isLoading: boolean
    fetchError: string | null
}

// faccio la fetch

export const useFetch = <T>(url: string): FetchState<T> => {
    // diamo i tipi allo stato iniziale 
    const [data, setData] = useState<T | null>(null)
    const [isLoading, setLoading] = useState(true)
    const [fetchError, setError] = useState<string | null>(null)

    useEffect(() => {
        const controller = new AbortController()
        const load = async () => {

            setLoading(true); setError(null)

            try {
                const response = await fetch(url, { signal: controller.signal })
                if (!response.ok) throw new Error(`HTTP ${response.status}`)
                const result: T = await response.json()
                setData(result)
            } catch (err) {
                if (err instanceof Error && err.name !== 'AbortError')
                    setError(err.message)
            } finally {
                if (!controller.signal.aborted) setLoading(false)
            }
        }
        load()
        return () => controller.abort()
    }, [url])
    return { data, isLoading, fetchError }
}



