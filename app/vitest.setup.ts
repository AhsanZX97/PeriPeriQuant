import '@testing-library/jest-dom/vitest'

class ResizeObserverStub {
  observe() {}
  unobserve() {}
  disconnect() {}
}

const g = globalThis as unknown as {
  ResizeObserver?: typeof ResizeObserver
}
g.ResizeObserver = g.ResizeObserver ?? ResizeObserverStub
