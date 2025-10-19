
export function formatFileSize(bytes) {
    if (!bytes || bytes <= 0) return ''
    const units = ['B', 'KB', 'MB', 'GB', 'TB']
    let index = 0
    let size = bytes
  
    while (size >= 1024 && index < units.length - 1) {
      size /= 1024
      index++
    }
  
    return `${Number.isInteger(size) ? size : size.toFixed(1)}${units[index]}`
  }
  