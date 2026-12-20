import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { services, type Service } from './services'
import { trackAnalyticsEvent } from '../analytics'

type PromotionStatus = 'upcoming' | 'active' | 'ended'

const promotionStartsAt = Date.parse('2026-12-25T00:00:00+11:00')
const promotionEndsAt = Date.parse('2027-03-01T00:00:00+11:00')

function RichText({ content }: { content: string }) {
  return <span dangerouslySetInnerHTML={{ __html: content }} />
}

function ServiceDetails({ service }: { service: Service }) {
  const { what, how } = service.details
  const closingNote = service.closingNote
  const structuredHowItems = how?.list?.filter((item) => typeof item !== 'string') ?? []
  const textHowItems = how?.list?.filter((item): item is string => typeof item === 'string') ?? []

  return (
    <>
      {what && (what.title || what.subtitle || what.content || what.list?.length) && (
        <section className="service-detail-section">
          {what.title && <h4>{what.title}</h4>}
          {what.subtitle && <p><RichText content={what.subtitle} /></p>}
          {what.content && <p><RichText content={what.content} /></p>}
          {what.list && (
            <ul>
              {what.list.map((item) => <li key={item}><RichText content={item} /></li>)}
            </ul>
          )}
        </section>
      )}

      {how && (how.title || how.list?.length) && (
        <section className="service-detail-section">
          {how.title && <h4>{how.title}</h4>}
          {structuredHowItems.length > 0 && (
            <dl className="service-fee-list">
              {structuredHowItems.map((item) => (
                <div key={item.item}>
                  <dt>{item.item}</dt>
                  <dd><RichText content={item.description} /></dd>
                </div>
              ))}
            </dl>
          )}
          {textHowItems.length > 0 && (
            <ul>
              {textHowItems.map((item) => <li key={item}><RichText content={item} /></li>)}
            </ul>
          )}
        </section>
      )}

      {closingNote && (closingNote.title || closingNote.description || closingNote.content) && (
        <section className="service-closing-note">
          {closingNote.title && <h4>{closingNote.title}</h4>}
          {(closingNote.description || closingNote.content) && (
            <p><RichText content={closingNote.description || closingNote.content || ''} /></p>
          )}
        </section>
      )}
    </>
  )
}

function ServiceCard({
  service,
  position,
  logistics = false,
  promotionVisible = false,
}: {
  service: Service
  position: number
  logistics?: boolean
  promotionVisible?: boolean
}) {
  const cardRef = useRef<HTMLElement>(null)
  const { description = [] } = service.details
  const hasMoreDetails = Boolean(
    service.details.what?.title ||
    service.details.what?.subtitle ||
    service.details.what?.content ||
    service.details.what?.list?.length ||
    service.details.how?.title ||
    service.details.how?.list?.length ||
    service.closingNote?.title ||
    service.closingNote?.description ||
    service.closingNote?.content,
  )
  const cost = logistics
    ? 'Travel fees vary by distance'
    : promotionVisible && service.promotionalCost
      ? service.promotionalCost
      : service.cost

  useEffect(() => {
    const card = cardRef.current
    if (!card || !('IntersectionObserver' in window)) return

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && entry.intersectionRatio >= 0.5) {
        trackAnalyticsEvent('service_card_view', {
          service_id: service.id,
          service_name: service.title,
          card_position: position,
        })
        observer.disconnect()
      }
    }, { threshold: 0.5 })

    observer.observe(card)
    return () => observer.disconnect()
  }, [position, service.id, service.title])

  return (
    <article ref={cardRef} className={`service-card${logistics ? ' service-card-logistics' : ''}`}>
      <div className="service-card-heading">
        <img
          className="service-image"
          src={service.imageUrl}
          alt={service.imageAlt}
          loading="lazy"
          style={{ objectPosition: service.imagePosition ?? 'center' }}
        />
        <div>
          <h3>
            <span className="service-keyword">{service.title.split(' ')[0]}</span>
            {service.title.slice(service.title.indexOf(' '))}
          </h3>
          <p className="service-subtitle">{service.subtitle}</p>
          <p className={`service-price${promotionVisible && service.promotionalCost ? ' service-price-promotional' : ''}`}>
            <RichText content={cost} />
          </p>
        </div>
      </div>

      <div className="service-copy">
        {description.map((paragraph, index) => (
          <p key={`${service.title}-description-${index}`}><RichText content={paragraph} /></p>
        ))}

        {logistics ? (
          <div className="service-expanded-content">
            <ServiceDetails service={service} />
          </div>
        ) : hasMoreDetails && (
          <details className="service-details">
            <summary>Explore what's included</summary>
            <div className="service-expanded-content">
              <ServiceDetails service={service} />
            </div>
          </details>
        )}

        <Link
          className="text-link"
          to="/contact"
          aria-label={`Ask about ${service.title}`}
          onClick={() => trackAnalyticsEvent('service_enquiry_click', {
            service_id: service.id,
            service_name: service.title,
            cta_location: 'service_card',
          })}
        >
          Ask about this service <span aria-hidden="true">↗</span>
        </Link>
      </div>
    </article>
  )
}

function ServicesPage() {
  const [promotionStatus, setPromotionStatus] = useState<PromotionStatus>('upcoming')

  useEffect(() => {
    const updatePromotionStatus = () => {
      const now = Date.now()
      setPromotionStatus(
        now < promotionStartsAt ? 'upcoming' : now < promotionEndsAt ? 'active' : 'ended',
      )
    }

    updatePromotionStatus()
    const intervalId = window.setInterval(updatePromotionStatus, 60_000)
    return () => window.clearInterval(intervalId)
  }, [])

  const promotionVisible = promotionStatus !== 'ended'
  const promotionActive = promotionStatus === 'active'
  const visibleServices = services.filter((service) => service.display)
  const programServices = visibleServices.filter((service) => service.category !== 'logistics')
  const logisticsService = visibleServices.find((service) => service.category === 'logistics')

  return (
    <section className="inner-page content-width services-page" aria-labelledby="services-title">
      <div className="page-heading">
        <p className="eyebrow"><span className="eyebrow-dot" /> WE'RE NOT CHASING PERFECT DOGS</p>
        <h1 id="services-title">We're helping you raise a dog <em>you love living with.</em></h1>
        <p className="page-lede">
          We’ll work at your pace, build skills that fit your everyday life and celebrate the little wins along the way.
          I’ll help you understand what makes your dog tick and give you the tools to keep building on what we learn together.
          Because training doesn’t stop when our session ends — it’s about the relationship you build, the things you practise together and finding more joy in everyday life.
          <br />
          Based in Werribee, I offer private, in-home training tailored to your family and dog across surrounding areas. Travel fees depend on distance from Werribee. 🐾
        </p>
      </div>

      {promotionStatus !== 'ended' && (
        <aside className="seasonal-offer" aria-labelledby="seasonal-offer-title">
          <div>
            <p className="eyebrow"><span className="eyebrow-dot" /> CHRISTMAS–FEBRUARY OFFER</p>
            <h2 id="seasonal-offer-title">
              {promotionActive ? 'Promotional prices are now available' : 'Promotional prices start 25 December 2026'}
            </h2>
            <p>
              Selected services are discounted from 25 December 2026 through 28 February 2027.
              Usual prices resume 1 March 2027.
            </p>
          </div>
          <Link className="button button-primary" to="/contact">Ask about the offer <span aria-hidden="true">↗</span></Link>
        </aside>
      )}

      <section className="service-section meet-greet-section" aria-labelledby="meet-greet-title">
        <div className="meet-greet-card">
          <div>
            <p className="eyebrow"><span className="eyebrow-dot" /> NEW · AVAILABLE YEAR-ROUND</p>
            <h2 id="meet-greet-title">Free meet-and-greet</h2>
            <p>
              Meet your trainer and talk about your goals in a conversation-only visit—no training is included.
              This is a permanent service and is not required to access promotional prices.
            </p>
          </div>
          <Link className="button button-primary" to="/contact">Ask about a meet-and-greet <span aria-hidden="true">↗</span></Link>
        </div>
      </section>

      <section className="service-section" aria-labelledby="programs-title">
        <h2 id="programs-title">Find the right support</h2>
        <div className="services-list">
          {programServices.map((service, index) => (
            <ServiceCard
              key={service.id}
              service={service}
              position={index + 1}
              promotionVisible={promotionVisible}
            />
          ))}
        </div>
      </section>

      {logisticsService && (
        <section className="service-section logistics-section" aria-labelledby="travel-title">
          <h2 id="travel-title">In-home sessions &amp; travel</h2>
          <div className="services-list">
            <ServiceCard service={logisticsService} position={programServices.length + 1} logistics />
          </div>
        </section>
      )}

      <div className="services-bottom">
        <Link className="button button-primary" to="/contact">
          Talk about your goals <span aria-hidden="true">↗</span>
        </Link>
      </div>
    </section>
  )
}

export default ServicesPage
