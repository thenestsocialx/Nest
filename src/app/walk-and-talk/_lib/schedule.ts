// Walk and Talk meets every Saturday and Sunday at 6:15 am on Besant Nagar beach, Chennai.
// Everything here works in India time (IST, UTC+5:30) whatever the server's own time zone is.

export const MEET_TIME = '6:15 am'
export const MEET_MINUTES = 6 * 60 + 15
export const END_TIME_ISO = '08:00:00'

const BESANT_NAGAR = { lat: 13.0003, lng: 80.2707 }
const IST_OFFSET_HOURS = 5.5
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']

export interface Morning {
  /** Start, e.g. 2026-12-13T06:15:00+05:30 */
  startIso: string
  endIso: string
  day: 'Saturday' | 'Sunday'
  /** e.g. 13 December */
  date: string
  /** Sunrise at Besant Nagar that morning, e.g. 6:21 am */
  sunrise: string
}

const pad = (n: number) => String(n).padStart(2, '0')

/**
 * Sunrise for a calendar day (given as a UTC-midnight Date) at Besant Nagar, in IST.
 * Standard sunrise equation (Almanac for Computers, 1990); accurate to about a minute.
 */
export function sunriseIST(day: Date): string {
  const rad = Math.PI / 180
  const start = Date.UTC(day.getUTCFullYear(), 0, 0)
  const dayOfYear = Math.floor((day.getTime() - start) / 86_400_000)
  const lngHour = BESANT_NAGAR.lng / 15
  const t = dayOfYear + (6 - lngHour) / 24
  const meanAnomaly = 0.9856 * t - 3.289
  let trueLng = meanAnomaly + 1.916 * Math.sin(meanAnomaly * rad) + 0.02 * Math.sin(2 * meanAnomaly * rad) + 282.634
  trueLng = ((trueLng % 360) + 360) % 360
  let ra = ((Math.atan(0.91764 * Math.tan(trueLng * rad)) / rad) % 360 + 360) % 360
  ra = (ra + Math.floor(trueLng / 90) * 90 - Math.floor(ra / 90) * 90) / 15
  const sinDec = 0.39782 * Math.sin(trueLng * rad)
  const cosDec = Math.cos(Math.asin(sinDec))
  const cosH = (Math.cos(90.833 * rad) - sinDec * Math.sin(BESANT_NAGAR.lat * rad)) / (cosDec * Math.cos(BESANT_NAGAR.lat * rad))
  const hourAngle = (360 - Math.acos(cosH) / rad) / 15
  const localMean = hourAngle + ra - 0.06571 * t - 6.622
  const ist = (((localMean - lngHour + IST_OFFSET_HOURS) % 24) + 24) % 24
  let h = Math.floor(ist)
  let m = Math.round((ist - h) * 60)
  if (m === 60) { h += 1; m = 0 }
  return `${h}:${pad(m)} am`
}

/** The next `count` walk mornings (Saturdays and Sundays), skipping today once 6:15 am IST has passed. */
export function upcomingMornings(count = 4, now = new Date()): Morning[] {
  // Shift "now" so the UTC getters read India time
  const ist = new Date(now.getTime() + IST_OFFSET_HOURS * 3_600_000)
  const minutesNow = ist.getUTCHours() * 60 + ist.getUTCMinutes()
  const mornings: Morning[] = []
  for (let offset = 0; mornings.length < count && offset < 21; offset++) {
    const day = new Date(Date.UTC(ist.getUTCFullYear(), ist.getUTCMonth(), ist.getUTCDate() + offset))
    const weekday = day.getUTCDay()
    if (weekday !== 6 && weekday !== 0) continue
    if (offset === 0 && minutesNow >= MEET_MINUTES) continue
    const ymd = `${day.getUTCFullYear()}-${pad(day.getUTCMonth() + 1)}-${pad(day.getUTCDate())}`
    mornings.push({
      startIso: `${ymd}T06:15:00+05:30`,
      endIso: `${ymd}T${END_TIME_ISO}+05:30`,
      day: weekday === 6 ? 'Saturday' : 'Sunday',
      date: `${day.getUTCDate()} ${MONTHS[day.getUTCMonth()]}`,
      sunrise: sunriseIST(day),
    })
  }
  return mornings
}
