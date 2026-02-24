<template>
  <div class="calendar-container">
    <h1>{{ currentYear }}年{{ currentMonth }}月</h1>
    <div class="calendar">
      <div v-for="day in calendarDays" :key="day.date" 
           :class="['day', { 'other-month': !day.isCurrentMonth }]"
           @click="day.isCurrentMonth && goToEdit(day.date)">
        <div class="date">{{ day.day }}</div>
        <div v-if="day.hasMemo" class="memo-indicator">●</div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const router = useRouter()
const { getMemoKeys } = useMemoStore()

const now = new Date()
const currentYear = now.getFullYear()
const currentMonth = now.getMonth() + 1

const calendarDays = computed(() => {
  const firstDay = new Date(currentYear, currentMonth - 1, 1)
  const lastDay = new Date(currentYear, currentMonth, 0)
  const startDay = firstDay.getDay()
  const days = []
  
  const prevMonthLast = new Date(currentYear, currentMonth - 1, 0).getDate()
  for (let i = startDay - 1; i >= 0; i--) {
    days.push({ day: prevMonthLast - i, isCurrentMonth: false, date: '', hasMemo: false })
  }
  
  const memoKeys = getMemoKeys()
  for (let i = 1; i <= lastDay.getDate(); i++) {
    const dateStr = `${currentYear}-${String(currentMonth).padStart(2, '0')}-${String(i).padStart(2, '0')}`
    days.push({ 
      day: i, 
      isCurrentMonth: true, 
      date: dateStr,
      hasMemo: memoKeys.includes(dateStr)
    })
  }
  
  const remaining = 42 - days.length
  for (let i = 1; i <= remaining; i++) {
    days.push({ day: i, isCurrentMonth: false, date: '', hasMemo: false })
  }
  
  return days
})

const goToEdit = (date: string) => {
  router.push(`/edit/${date}`)
}
</script>

<style scoped>
.calendar-container {
  max-width: 800px;
  margin: 0 auto;
  padding: 20px;
}
h1 {
  text-align: center;
  margin-bottom: 20px;
}
.calendar {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 10px;
}
.day {
  aspect-ratio: 1;
  border: 1px solid #ddd;
  padding: 10px;
  cursor: pointer;
  position: relative;
}
.day:hover {
  background: #f0f0f0;
}
.day.other-month {
  opacity: 0.3;
  cursor: default;
}
.date {
  font-weight: bold;
}
.memo-indicator {
  position: absolute;
  bottom: 5px;
  right: 5px;
  color: #4CAF50;
  font-size: 20px;
}
</style>
