/**
 * A monitor with a phone in front of it, both showing screenshots of a sample site.
 * Pure CSS, so it stays crisp at every size.
 */
export default function DeviceMockup({ desktop, mobile, alt, eager = false, className = '' }) {
  const loading = eager ? 'eager' : 'lazy'
  return (
    <div className={`relative ${className}`}>
      {/* Monitor */}
      <div className="relative mr-[12%]">
        <div className="rounded-[1.1rem] bg-ink p-[2.2%] shadow-device">
          <div className="aspect-[16/10] overflow-hidden rounded-[0.55rem] bg-mist">
            {desktop ? (
              <img
                src={desktop}
                alt={alt ? `${alt}, desktop view` : ''}
                loading={loading}
                fetchPriority={eager ? 'high' : undefined}
                decoding="async"
                width="1440"
                height="900"
                className="size-full object-cover object-top"
              />
            ) : (
              <div className="skeleton size-full rounded-none" />
            )}
          </div>
        </div>
        {/* Stand */}
        <div className="mx-auto h-[1.6rem] w-[18%] bg-gradient-to-b from-[#1b2466] to-[#0b1140] [clip-path:polygon(18%_0,82%_0,100%_100%,0_100%)]" />
        <div className="mx-auto h-[0.45rem] w-[30%] rounded-full bg-[#0b1140]" />
      </div>

      {/* Phone */}
      <div className="absolute right-0 bottom-[-4%] w-[24%] rounded-[1.4rem] bg-ink p-[1.6%] shadow-device ring-1 ring-white/10 sm:rounded-[1.8rem]">
        <div className="relative aspect-[500/1083] overflow-hidden rounded-[1.05rem] bg-mist sm:rounded-[1.4rem]">
          {mobile ? (
            <img
              src={mobile}
              alt={alt ? `${alt}, mobile view` : ''}
              loading={loading}
              decoding="async"
              width="500"
              height="1083"
              className="size-full object-cover object-top"
            />
          ) : (
            <div className="skeleton size-full rounded-none" />
          )}
          <span className="absolute top-[1.5%] left-1/2 h-[2.2%] w-[32%] -translate-x-1/2 rounded-full bg-ink" />
        </div>
      </div>
    </div>
  )
}
