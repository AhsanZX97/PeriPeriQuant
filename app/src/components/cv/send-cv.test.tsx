import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { SendCv } from './send-cv'

describe('SendCv', () => {
  it('rejects a non-PDF upload with a clear error', async () => {
    render(
      <SendCv
        endpoint="/api/cv"
        formStartedAt={Date.now() - 15_000}
      />,
    )

    const input = screen.getByLabelText(/upload.*cv/i)
    const file = new File(['not a pdf'], 'cv.png', { type: 'image/png' })

    await userEvent.upload(input, file)

    expect(await screen.findByText(/pdf only|upload a pdf/i)).toBeInTheDocument()
  })
})

