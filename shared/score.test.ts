import { describe, expect, it } from 'vitest'
import { addResult, emptyScore } from './protocol'

describe('score', () => {
  it('counts wins per seat and draws', () => {
    let s = emptyScore()
    s = addResult(s, 1)
    s = addResult(s, 2)
    s = addResult(s, 1)
    s = addResult(s, 0)
    expect(s).toEqual({ 1: 2, 2: 1, draws: 1 })
  })
  it('does not mutate', () => {
    const s = emptyScore()
    addResult(s, 2)
    expect(s).toEqual(emptyScore())
  })
})
