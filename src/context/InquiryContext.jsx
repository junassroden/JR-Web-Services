import { createContext, useCallback, useContext, useMemo, useState } from 'react'

const InquiryContext = createContext(null)

/** Lets a pricing button pre-select a package in the contact form. */
export function InquiryProvider({ children }) {
  const [packageId, setPackageId] = useState('')

  const choosePackage = useCallback((id) => {
    setPackageId(id ? String(id) : '')
    const contact = document.getElementById('contact')
    if (contact) {
      contact.scrollIntoView({ behavior: 'smooth', block: 'start' })
      // Move keyboard focus to the form after scrolling, without jumping again.
      window.setTimeout(() => document.getElementById('inquiry-name')?.focus({ preventScroll: true }), 500)
    }
  }, [])

  const value = useMemo(() => ({ packageId, setPackageId, choosePackage }), [packageId, choosePackage])

  return <InquiryContext.Provider value={value}>{children}</InquiryContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useInquiry() {
  const ctx = useContext(InquiryContext)
  if (!ctx) throw new Error('useInquiry must be used inside <InquiryProvider>')
  return ctx
}
