// pages/tomorrow/tomorrow.js
Page({
  data: {
    tasks: [],          // 任务数组 [{id, text, completed}]
    newTaskText: ''     // 输入框的内容
  },

  onLoad() {
    this.loadTasks()
  },

  // 从缓存读取任务列表
  loadTasks() {
    const stored = wx.getStorageSync('tomorrowTasks')
    if (stored && Array.isArray(stored)) {
      this.setData({ tasks: stored })
    } else {
      // 示例初始任务
      this.setData({ tasks: [
        { id: Date.now(), text: '购买牛奶', completed: false },
        { id: Date.now()+1, text: '给植物浇水', completed: false }
      ] })
      this.saveTasks()
    }
  },

  // 保存任务列表到缓存
  saveTasks() {
    wx.setStorageSync('tomorrowTasks', this.data.tasks)
  },

  // 输入框内容变化
  onTaskInput(e) {
    this.setData({ newTaskText: e.detail.value })
  },

  // 添加新任务
  addTask() {
    const text = this.data.newTaskText.trim()
    if (text === '') {
      wx.showToast({ title: '请输入任务内容', icon: 'none' })
      return
    }
    const newTask = {
      id: Date.now(),
      text: text,
      completed: false
    }
    const newTasks = [newTask, ...this.data.tasks]
    this.setData({ tasks: newTasks, newTaskText: '' })
    this.saveTasks()
  },

  // 切换任务完成状态（通过 checkbox 的 bindchange 事件）
  toggleComplete(e) {
    const taskId = e.currentTarget.dataset.id
    const newTasks = this.data.tasks.map(task => {
      if (task.id === taskId) {
        return { ...task, completed: !task.completed }
      }
      return task
    })
    this.setData({ tasks: newTasks })
    this.saveTasks()
  },

  // 删除任务
  deleteTask(e) {
    const taskId = e.currentTarget.dataset.id
    const newTasks = this.data.tasks.filter(task => task.id !== taskId)
    this.setData({ tasks: newTasks })
    this.saveTasks()
  },

  // 一键清除已完成任务
  clearCompleted() {
    const remaining = this.data.tasks.filter(task => !task.completed)
    this.setData({ tasks: remaining })
    this.saveTasks()
    wx.showToast({ title: '已清理完成项', icon: 'success' })
  }
})