'use client'

import { useRef, useState, type FocusEvent } from 'react'

import { Button } from '@/components/ui'
import { cn } from '@/lib/utils'

function todayIso() {
  const now = new Date()
  now.setHours(0, 0, 0, 0)
  return now.toISOString().slice(0, 10)
}

function addDaysIso(value: string, days: number) {
  const date = new Date(`${value}T00:00:00`)
  date.setDate(date.getDate() + days)
  return date.toISOString().slice(0, 10)
}

function formatDate(value: string) {
  if (!value) return ''
  const [year, month, day] = value.split('-')
  return `${month}/${day}/${year}`
}

// TODO: Acme Heritage's booking engine URL (never ship another client's)
const BOOKING_URL = 'https://example.com/book'

// Real input covers the whole field (opacity-0 — iOS renders its own date segments
// regardless of text color, so only opacity reliably hides them) so a tap opens the
// native picker on the first tap instead of a second one; the visible overlay sits on top.
const HIDDEN_INPUT = 'absolute inset-0 h-full w-full opacity-0'

// Mobile Safari opens the native date picker on any tap inside the field. Desktop browsers
// only open it via the (here invisible) calendar icon, so a click on the rest of the field
// focuses the hidden input with no visible reaction — reads as broken. showPicker() forces
// the same tap-anywhere behaviour on desktop; unsupported browsers just keep today's focus-only fallback.
function openDatePicker(event: FocusEvent<HTMLInputElement>) {
  event.currentTarget.showPicker?.()
}

type BookingWidgetProps = {
  bookingUrl?: string | null
}

export function BookingWidget({ bookingUrl }: BookingWidgetProps) {
  const [checkIn, setCheckIn] = useState('')
  const [checkOut, setCheckOut] = useState('')
  const [guests, setGuests] = useState('2')
  const [isGuestsFocused, setIsGuestsFocused] = useState(false)
  const [promoCode, setPromoCode] = useState('')
  const guestsInputRef = useRef<HTMLInputElement>(null)

  const minCheckIn = todayIso()
  const minCheckOut = addDaysIso(checkIn > minCheckIn ? checkIn : minCheckIn, 1)

  function handleCheckInChange(value: string) {
    setCheckIn(value)
    // Checkout must always be at least one night after the new check-in date.
    if (checkOut && checkOut <= value) setCheckOut(addDaysIso(value, 1))
  }

  function handleCheckAvailability() {
    const params = new URLSearchParams({ src: 'hws' })
    // The booking engine requires fromDate and toDate together, or it discards both.
    if (checkIn) {
      params.set('fromDate', checkIn.replace(/-/g, ''))
      params.set('toDate', (checkOut || addDaysIso(checkIn, 1)).replace(/-/g, ''))
    }
    if (guests) params.set('adult', guests)
    if (promoCode) params.set('promo', promoCode)

    const targetUrl = bookingUrl || BOOKING_URL
    window.open(`${targetUrl}?${params.toString()}`, '_blank', 'noopener,noreferrer')
  }

  return (
    <div className="992:-mb-26 max-992:410:px-70 max-992:640:max-w-4/5 max-992:640:mx-auto relative z-2 z-11 -mb-222 px-26">
      <div className={cn('section-intro-booking')}>
        <div className={cn('section-intro-booking-field')}>
          <span className={cn('section-intro-booking-label')}>Check-in</span>
          <div className="relative">
            <span className={cn('section-intro-booking-value pointer-events-none block')}>
              {formatDate(checkIn) || 'Select Date'}
            </span>
            <input
              className={cn(HIDDEN_INPUT)}
              min={minCheckIn}
              onChange={(event) => handleCheckInChange(event.target.value)}
              onFocus={openDatePicker}
              type="date"
              value={checkIn}
            />
          </div>
        </div>

        <div className={cn('section-intro-booking-field')}>
          <span className={cn('section-intro-booking-label')}>Check-out</span>
          <div className="relative">
            <span className={cn('section-intro-booking-value pointer-events-none block')}>
              {formatDate(checkOut) || 'Select Date'}
            </span>
            <input
              className={cn(HIDDEN_INPUT)}
              min={minCheckOut}
              onChange={(event) => setCheckOut(event.target.value)}
              onFocus={openDatePicker}
              type="date"
              value={checkOut}
            />
          </div>
        </div>

        <div
          className={cn('section-intro-booking-field cursor-text')}
          onClick={() => guestsInputRef.current?.focus()}
        >
          <span className={cn('section-intro-booking-label')}>Guests</span>
          <div className={cn('section-intro-booking-value flex items-baseline gap-2')}>
            <input
              aria-label="Number of guests"
              className={cn('m-0 w-auto border-0 bg-transparent p-0 outline-none')}
              inputMode="numeric"
              onBlur={() => {
                setGuests((prev) => String(Math.max(1, Number(prev) || 1)))
                setIsGuestsFocused(false)
              }}
              onChange={(event) => setGuests(event.target.value)}
              onFocus={() => setIsGuestsFocused(true)}
              onInput={(event) => {
                const input = event.currentTarget
                input.value = input.value.replace(/\D/g, '')
              }}
              ref={guestsInputRef}
              size={Math.max(1, guests.length)}
              type="text"
              value={guests}
            />
            {!isGuestsFocused && <span aria-hidden="true">Guests</span>}
          </div>
        </div>

        <div className={cn('section-intro-booking-field')}>
          <span className={cn('section-intro-booking-label')}>Promo Code</span>
          <input
            className={cn('section-intro-booking-value w-full bg-transparent outline-none')}
            onChange={(event) => setPromoCode(event.target.value)}
            placeholder="Enter Code"
            type="text"
            value={promoCode}
          />
        </div>

        <Button
          aria-label="Check room availability"
          className={cn('section-intro-booking-cta')}
          color="brand"
          onClick={handleCheckAvailability}
          type="button"
          variant="outlined"
        >
          Check availability
        </Button>
      </div>
    </div>
  )
}
