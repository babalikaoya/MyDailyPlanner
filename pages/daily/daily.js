// pages/daily/daily.js
Page({
  data: {
    currentDate: '',
    content: '',
    contentLen: 0,
  },

  onLoad() {
    const today = this.getTodayStr()
    this.setData({ currentDate: today })
    this.loadRecord(today)
  },

  getTodayStr() {
    const date = new Date()
    const year = date.getFullYear()
    const month = (date.getMonth() + 1).toString().padStart(2, '0')
    const day = date.getDate().toString().padStart(2, '0')
    return `${year}-${month}-${day}`
  },

  /**
   * 兼容三种情况：旧版纯字符串、新版对象 { content }、异常空值
   */
  parseDailyStorage(raw) {
    if (raw == null || raw === '') {
      return ''
    }
    if (typeof raw === 'string') {
      return raw
    }
    if (typeof raw === 'object' && raw.content != null) {
      return String(raw.content)
    }
    return ''
  },

  loadRecord(date) {
    const key = `daily_${date}`
    const saved = wx.getStorageSync(key)
    const text = this.parseDailyStorage(saved)
    this.setData({
      content: text,
      contentLen: text.length,
    })
  },

  onDateChange(e) {
    const newDate = e.detail.value
    this.setData({ currentDate: newDate })
    this.loadRecord(newDate)
  },

  onContentInput(e) {
    const v = e.detail.value
    this.setData({
      content: v,
      contentLen: v.length,
    })
  },

  saveRecord() {
    const date = this.data.currentDate
    if (!date) {
      wx.showToast({ title: '日期无效', icon: 'none' })
      return
    }
    const key = `daily_${date}`
    const prev = wx.getStorageSync(key)

    // 若原本是对象结构（例如曾用过带 summary 的版本），保留其它字段只更新 content
    let toSave = this.data.content
    if (prev && typeof prev === 'object' && !Array.isArray(prev)) {
      toSave = { ...prev, content: this.data.content }
    }

    try {
      wx.setStorageSync(key, toSave)
    } catch (err) {
      wx.showToast({ title: '存储失败，请重试', icon: 'none' })
      return
    }

    wx.showToast({ title: '已保存', icon: 'success', duration: 1500 })
  },
})
