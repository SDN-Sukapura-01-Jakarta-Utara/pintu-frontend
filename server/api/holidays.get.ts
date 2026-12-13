export default defineEventHandler(async (event) => {
  const query = getQuery(event)
  const year = query.year || new Date().getFullYear()

  try {
    const response = await fetch(`https://use.api.co.id/holidays/indonesia?year=${year}`, {
      headers: {
        'x-api-co-id': '9q10bmdRRj9oFfLNjTXTr6cAmj96RC83t280mOQMWRQ32cifrR'
      }
    })

    if (!response.ok) {
      throw new Error(`API responded with status: ${response.status}`)
    }

    const data = await response.json()
    return data
  } catch (error) {
    console.error('Error fetching holidays:', error)
    return {
      is_success: false,
      message: error instanceof Error ? error.message : 'Failed to fetch holidays',
      data: []
    }
  }
})
