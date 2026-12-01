const API_URL = process.env.API_URL || 'http://api:3000/api/demo'

async function runService() {
  try {
    const res = await fetch(API_URL)
    if (!res.ok) {
      throw new Error(`Request failed with status ${res.status}`)
    }

    const data = await res.json()
    console.log('ชื่อ-นามสกุล:', data.student?.title)
    console.log('รหัสนักศึกษา:', data.student?.detail)
    console.log('Git:', data.git?.title)
    console.log('Docker:', data.docker?.title)
  } catch (err) {
    console.error('service.js error:', err.message)
    process.exitCode = 1
  }
}

runService()