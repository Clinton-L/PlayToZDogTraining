import { Link } from 'react-router-dom'
import testimonials from '../assets/Testimonials.json'

function HomePage() {
  return (
    <>
      <section className="inner-page content-width" aria-label="Welcome">
        <div className="page-heading">
          <p className="eyebrow"><span className="eyebrow-dot" /> GOOD DAYS START TOGETHER</p>
          <h1 id="about-title">Dog Training in Werribee <em>and Surrounding Suburbs</em></h1>
        </div>
        <p>Play to Z draws on a background in zoology, animal behaviour and scent detection dog handling to deliver supportive, reward-based dog training for the small moments that make up life with your best friend.</p>
      </section>

      <section className="intro-section content-width" aria-labelledby="intro-title">
        <div className="intro-heading">
          <h2 id="intro-title">More connection.<br /><em>Less guesswork.</em></h2>
        </div>
        <p className="intro-copy">
          <b>Good dog training</b> isn’t about chasing perfection. It’s about fitting it into the life you already have. At Play to Z Dog Training, we don’t chase perfection; we focus on three important fundamentals:
        </p>
        <div className="principles">
          <article className="principle">
            <span className="principle-number">01</span>
            <h3>Start with <b>understanding</b></h3>
            <p>When you and your dog struggle to understand each other, frustration can become one of the biggest barriers to training. With a background in zoology, we help you recognise what your dog is communicating, replace frustration with curiosity, and respond in ways that build understanding and trust.</p>
          </article>
          <article className="principle">
            <span className="principle-number">02</span>
            <h3><b>Practice</b> what matters</h3>
            <p>From calmer walks to settling at home, we focus on the skills that will make the biggest difference to your life with your dog. No one-size-fits-all routines that fall apart when you get home. We build practical strategies around your dog, your environment and your everyday life, so you know how to put them into practice when it matters most.</p>
          </article>
          <article className="principle">
            <span className="principle-number">03</span>
            <h3><b>Celebrate</b> the small wins</h3>
            <p>Real change comes from patient practice, realistic expectations and recognising progress along the way. Training isn’t a straight line, and that doesn’t mean you’re doing it wrong. We’ll help you celebrate the small wins, build your confidence and see just how far you and your dog can go.</p>
          </article>
        </div>
      </section>

      <section className="intro-section content-width testimonial-section" aria-labelledby="testimonials-title">
        <div className="intro-heading">
          <h2 id="testimonials-title">What our clients say</h2>
        </div>
        <div className="testimonials">
          {testimonials.map((testimonial) => (
            <article className="testimonial" key={testimonial.Author}>
              <blockquote>
                <p>{testimonial.Quote}</p>
              </blockquote>
              <footer className="testimonial-reference">
                <cite>{testimonial.Author}</cite>
              </footer>
            </article>
          ))}
        </div>
      </section>

      <section className="intro-section content-width" aria-labelledby="offerings-title">
        <div className="intro-heading">
          <h2 id="offerings-title">What we offer</h2>
        </div>
        <div className="offerings">
          <article className="offering">
            <span className="offering-number">01</span>
            <h3>Begin — Puppy Foundations</h3>
            <p>Designed for puppies aged 8–16 weeks, this program helps you navigate the essentials, from toilet training and biting to settling and everyday life. Learn to understand your puppy, build your confidence and lay the foundations for a life together.</p>
            <Link to="/services" aria-label="Explore Begin — Puppy Foundations">Explore this service <span aria-hidden="true">↗</span></Link>
          </article>
          <article className="offering">
            <span className="offering-number">02</span>
            <h3>Learn — Initial Consultation</h3>
            <p>Whether you're navigating everyday challenges or unsure where to start, we'll explore your goals, your dog's needs and practical ways forward. Leave with clearer direction, tailored guidance and confidence in your next steps, with honest advice on whether Play to Z is the right fit.</p>
            <Link to="/services" aria-label="Explore Learn — Initial Consultation">Explore this service <span aria-hidden="true">↗</span></Link>
          </article>
          <article className="offering">
            <span className="offering-number">03</span>
            <h3>Grow — Life Manners</h3>
            <p>From excitable greetings and jumping up to adolescent antics, GROW helps you build the everyday manners, calmness and connection that make life with your dog easier. Unlike BEGIN, which focuses on laying foundations for puppies aged 8–16 weeks, GROW builds on your dog's existing skills to tackle everyday challenges and suit your family's life. With practical, personalised training, you'll develop habits that work in real life and enjoy a stronger relationship along the way.</p>
            <Link to="/services" aria-label="Explore Grow — Life Manners">Explore this service <span aria-hidden="true">↗</span></Link>
          </article>
          <article className="offering">
            <span className="offering-number">04</span>
            <h3>Thrive — Advanced Skills</h3>
            <p>
              From coming when called to walking nicely on lead, THRIVE helps you build practical skills that make everyday life with your dog easier and more enjoyable. Through personalised, reward-based training, you'll develop your dog's understanding, build confidence and practise skills that work in real life.
              <br />
              Unlike GROW, which focuses on everyday manners and broader behavioural challenges, THRIVE focuses on specific skills such as recall, loose-lead walking and responding around distractions.
            </p>
            <Link to="/services" aria-label="Explore Thrive — Advanced and Targeted Skills">Explore this service <span aria-hidden="true">↗</span></Link>
          </article>
        </div>
      </section>
      
      <section className="closing-band">
        <div className="content-width closing-content">
          <p className="eyebrow">READY WHEN YOU ARE</p>
          <h2>A better everyday<br /><em>starts together.</em></h2>
          <Link className="button button-light" to="/contact">
            Talk with your Dog trainer <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </section>
    </>
  )
}

export default HomePage