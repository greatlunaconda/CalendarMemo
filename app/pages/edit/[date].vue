<template>
  <div class="edit-container">
    <h1>{{ route.params.date }}</h1>
    
    <div class="editor">
      <textarea v-model="text" placeholder="メモを入力..."></textarea>
      
      <div class="canvas-section">
        <canvas ref="canvasRef" width="600" height="400" @mousedown="startDrawing" 
                @mousemove="draw" @mouseup="stopDrawing" @mouseleave="stopDrawing"></canvas>
        <div class="tools">
          <button @click="clearCanvas">クリア</button>
          <input type="color" v-model="color">
          <input type="range" v-model="lineWidth" min="1" max="20">
        </div>
      </div>
    </div>
    
    <div class="actions">
      <button @click="save" class="save-btn">保存</button>
      <button @click="router.push('/')" class="back-btn">戻る</button>
    </div>
  </div>
</template>

<script setup lang="ts">
const route = useRoute()
const router = useRouter()
const { saveMemo, loadMemo } = useMemoStore()

const text = ref('')
const canvasRef = ref<HTMLCanvasElement | null>(null)
const isDrawing = ref(false)
const color = ref('#000000')
const lineWidth = ref(3)
let ctx: CanvasRenderingContext2D | null = null

onMounted(() => {
  if (canvasRef.value) {
    ctx = canvasRef.value.getContext('2d')
    if (ctx) {
      ctx.lineCap = 'round'
      ctx.lineJoin = 'round'
    }
  }
  
  const data = loadMemo(route.params.date as string)
  if (data) {
    text.value = data.text
    if (data.canvas && ctx) {
      const img = new Image()
      img.onload = () => ctx!.drawImage(img, 0, 0)
      img.src = data.canvas
    }
  }
})

const startDrawing = (e: MouseEvent) => {
  isDrawing.value = true
  if (ctx && canvasRef.value) {
    const rect = canvasRef.value.getBoundingClientRect()
    ctx.beginPath()
    ctx.moveTo(e.clientX - rect.left, e.clientY - rect.top)
  }
}

const draw = (e: MouseEvent) => {
  if (!isDrawing.value || !ctx || !canvasRef.value) return
  const rect = canvasRef.value.getBoundingClientRect()
  ctx.strokeStyle = color.value
  ctx.lineWidth = lineWidth.value
  ctx.lineTo(e.clientX - rect.left, e.clientY - rect.top)
  ctx.stroke()
}

const stopDrawing = () => {
  isDrawing.value = false
}

const clearCanvas = () => {
  if (ctx && canvasRef.value) {
    ctx.clearRect(0, 0, canvasRef.value.width, canvasRef.value.height)
  }
}

const save = () => {
  const canvasData = canvasRef.value?.toDataURL() || ''
  saveMemo(route.params.date as string, { text: text.value, canvas: canvasData })
  alert('保存しました')
  router.push('/')
}
</script>

<style scoped>
.edit-container {
  max-width: 800px;
  margin: 0 auto;
  padding: 20px;
}
h1 {
  text-align: center;
  margin-bottom: 20px;
}
.editor {
  display: flex;
  flex-direction: column;
  gap: 20px;
}
textarea {
  width: 100%;
  height: 150px;
  padding: 10px;
  font-size: 16px;
  border: 1px solid #ddd;
  border-radius: 4px;
}
.canvas-section {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
canvas {
  border: 1px solid #ddd;
  cursor: crosshair;
  background: white;
}
.tools {
  display: flex;
  gap: 10px;
  align-items: center;
}
.actions {
  margin-top: 20px;
  display: flex;
  gap: 10px;
  justify-content: center;
}
button {
  padding: 10px 20px;
  font-size: 16px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}
.save-btn {
  background: #4CAF50;
  color: white;
}
.back-btn {
  background: #666;
  color: white;
}
</style>
