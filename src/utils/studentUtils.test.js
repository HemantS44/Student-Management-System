import { describe, it, expect } from 'vitest'
import {
  getAverageMarks,
  getAssignmentPercent,
  getRiskReasons,
  enrichStudent,
} from './studentUtils'

describe('getAverageMarks', () => {
  it('averages two subjects', () => {
    expect(getAverageMarks({ marks: { a: 40, b: 60 } })).toBe(50)
  })
  it('handles decimal averages', () => {
    expect(getAverageMarks({ marks: { a: 75, b: 76 } })).toBe(75.5)
  })
  it('returns 0 when there are no marks', () => {
    expect(getAverageMarks({ marks: {} })).toBe(0)
  })
})

describe('getAssignmentPercent', () => {
  it('calculates the completion percentage', () => {
    expect(getAssignmentPercent({ assignments: { completed: 3, total: 4 } })).toBe(75)
  })
  it('returns 0 when total is 0', () => {
    expect(getAssignmentPercent({ assignments: { completed: 0, total: 0 } })).toBe(0)
  })
})

describe('getRiskReasons', () => {
  it('flags low attendance', () => {
    expect(getRiskReasons({ attendance: 60, marks: { a: 80 } })).toHaveLength(1)
  })
  it('flags low average marks', () => {
    expect(getRiskReasons({ attendance: 90, marks: { a: 30 } })).toHaveLength(1)
  })
  it('flags both problems together', () => {
    expect(getRiskReasons({ attendance: 50, marks: { a: 20 } })).toHaveLength(2)
  })
  it('treats attendance of exactly 75 as safe', () => {
    expect(getRiskReasons({ attendance: 75, marks: { a: 80 } })).toHaveLength(0)
  })
  it('treats an average of exactly 40 as safe', () => {
    expect(getRiskReasons({ attendance: 80, marks: { a: 40 } })).toHaveLength(0)
  })
})

describe('enrichStudent', () => {
  const base = { attendance: 90, marks: { a: 70, b: 80 }, assignments: { completed: 2, total: 4 }, status: 'Good' }

  it('marks a healthy student as Good Standing', () => {
    expect(enrichStudent(base).status).toBe('Good Standing')
  })
  it('marks a struggling student as At Risk', () => {
    expect(enrichStudent({ ...base, attendance: 50 }).status).toBe('At Risk')
  })
  it('adds computed average and assignment percent', () => {
    const s = enrichStudent(base)
    expect(s.average).toBe(75)
    expect(s.assignmentPercent).toBe(50)
  })
})