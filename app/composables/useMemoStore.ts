export const useMemoStore = () => {
  const STORAGE_KEY = 'calendar-memos'

  const saveMemo = (date: string, data: { text: string; canvas: string }) => {
    if (process.client) {
      const memos = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}')
      memos[date] = data
      localStorage.setItem(STORAGE_KEY, JSON.stringify(memos))
    }
  }

  const loadMemo = (date: string) => {
    if (process.client) {
      const memos = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}')
      return memos[date] || null
    }
    return null
  }

  const getMemoKeys = () => {
    if (process.client) {
      const memos = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}')
      return Object.keys(memos)
    }
    return []
  }

  return { saveMemo, loadMemo, getMemoKeys }
}
