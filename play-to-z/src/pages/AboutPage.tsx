import { Link } from 'react-router-dom'
import { useState } from 'react'
import KelsHawkOnDuty from '../assets/KelsHawkOnDuty-about.jpg'
import KelsBanjoField from '../assets/KelsBanjoField.jpg'
import KelsKoala from '../assets/KelsKoala.jpg'
import KelsGrad from '../assets/KelsGrad.jpg'
import JetAdult from '../assets/in-loving-memory/Jet-Adult.webp'
import JetCouch from '../assets/in-loving-memory/Jet-Couch.webp'
import JetYoung from '../assets/in-loving-memory/Jet-Young.webp'
import NinaAdult from '../assets/in-loving-memory/Nina-Adult.webp'
import NinaPuppy from '../assets/in-loving-memory/Nina-Puppy.webp'
import RiffCamping from '../assets/in-loving-memory/Riff-Camping.jpg'
import RiffHome from '../assets/in-loving-memory/Riff-Home.webp'
import RockieAdult from '../assets/in-loving-memory/Rockie-Adult.jpg'
import RockiePuppy from '../assets/in-loving-memory/Rockie-Puppy.jpg'

const memorialDogs = [
  {
    name: 'Jet',
    photos: [
      { src: JetAdult, alt: 'Jet resting among wildflowers' },
      { src: JetCouch, alt: 'Jet curled up on the couch' },
      { src: JetYoung, alt: 'Jet as a young dog' },
    ],
  },
  {
    name: 'Nina',
    photos: [
      { src: NinaAdult, alt: 'Nina being held at home' },
      { src: NinaPuppy, alt: 'Nina as a puppy resting on a cushion' },
    ],
  },
  {
    name: 'Riff',
    photos: [
      { src: RiffCamping, alt: 'Riff relaxing at a campsite' },
      { src: RiffHome, alt: 'Riff at home' },
    ],
  },
  {
    name: 'Rockie',
    photos: [
      { src: RockieAdult, alt: 'Rockie sitting outside' },
      { src: RockiePuppy, alt: 'Rockie as a puppy on the deck' },
    ],
  },
]

function InLovingMemory() {
  const [activeDogIndex, setActiveDogIndex] = useState(0)
  const [activePhotoIndex, setActivePhotoIndex] = useState(0)
  const activeDog = memorialDogs[activeDogIndex]
  const activePhoto = activeDog.photos[activePhotoIndex]

  const changeDog = (direction: -1 | 1) => {
    setActiveDogIndex((currentIndex) =>
      (currentIndex + direction + memorialDogs.length) % memorialDogs.length,
    )
    setActivePhotoIndex(0)
  }

  return (
    <section className="memory-section" aria-labelledby="memory-title">
      <div className="memory-heading">
        <p className="eyebrow"><span className="eyebrow-dot" /> ALWAYS PART OF THE STORY</p>
        <h2 id="memory-title">In loving memory</h2>
        <p>Remembering the much-loved companions who shared our lives.</p>
      </div>
      <div className="memory-carousel" role="group" aria-label="In loving memory" aria-roledescription="carousel">
        <div
          className="memory-slide"
          role="group"
          aria-roledescription="slide"
          aria-label={`${activeDogIndex + 1} of ${memorialDogs.length}: ${activeDog.name}`}
        >
          <img className="memory-photo" src={activePhoto.src} alt={activePhoto.alt} />
          <div className="memory-slide-content">
            <h3>{activeDog.name}</h3>
            <div className="memory-thumbnails" role="group" aria-label={`${activeDog.name} photos`}>
              {activeDog.photos.map((photo, index) => (
                <button
                  aria-label={`Show ${activeDog.name} photo ${index + 1}`}
                  aria-pressed={activePhotoIndex === index}
                  className="memory-thumbnail"
                  key={photo.src}
                  onClick={() => setActivePhotoIndex(index)}
                  type="button"
                >
                  <img src={photo.src} alt="" aria-hidden="true" />
                </button>
              ))}
            </div>
          </div>
        </div>
        <div className="memory-controls">
          <button className="memory-control" onClick={() => changeDog(-1)} type="button">
            <span aria-hidden="true">←</span> Previous dog
          </button>
          <p aria-atomic="true" aria-live="polite" className="memory-position">
            {activeDog.name} · {activeDogIndex + 1} of {memorialDogs.length}
          </p>
          <button className="memory-control" onClick={() => changeDog(1)} type="button">
            Next dog <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>
    </section>
  )
}

function AboutPage() {
  return (
    <section className="inner-page content-width" aria-labelledby="about-title">
      <div className="page-heading">
        <p className="eyebrow"><span className="eyebrow-dot" /> ABOUT PLAYTOZ</p>
        <h1 id="about-title">A little more about <em>the person behind the leash.</em></h1>
        <p className="page-lede">
          Understanding your dog changes the way everyday life feels
          <br /> 
          Because better training starts with understanding the dog in front of you.
        </p>
      </div>
      <div className="about-story about-story-feature">
        <img
          className="about-photo about-photo-feature"
          src={KelsHawkOnDuty}
          alt="Kelsey with Hawk, a scent-detection dog in training"
        />
        <div className="story-copy">
          <p className="eyebrow">HI I'M THE PERSON BEHIND PLAY TO Z.</p>
          <h2><em>Meet</em> the human behind the treats.</h2>
          <p><b>Hi, I'm Kelsey.</b></p>
          <p>
            I’ve loved animals for as long as I can remember. My curiosity led me to become a zoologist, where I developed a deeper understanding of how animals behave, learn, and interact with their environment.
          </p>
          <p>
            That passion took me into conservation, where I now work with scent detection dogs helping protect the species and places that matter.
            Working alongside these incredible dogs opened my eyes to just how much goes on beneath the surface of what we see. It deepened my understanding about what motivates dogs, how their natural instincts shape their behaviour, and how we can use that understanding to help them thrive.
          </p>
          <p>
            Living with a dog who experienced significant behavioural challenges also taught me how overwhelming it can feel when everyday life becomes difficult and you're not sure what to try next. It showed me how much families need practical support, understanding and guidance without judgement.
            <br />
            That's why I created Play to Z: to help families across Werribee and Melbourne's western suburbs better understand their dogs, build confidence and find ways forward that work for their lives.
          </p>
          <p>
            <Link className="button button-primary" to="/contact">
              Come say hello <span aria-hidden="true">↗</span>
            </Link>
          </p>
        </div>
      </div>
      <div className="about-story about-story-reversed about-story-banjo">
        <img
          className="about-photo about-photo-feature about-photo-banjo"
          src={KelsBanjoField}
          aria-hidden="true"
          alt="Kelsey with Banjo, a scent-detection dog in action"
        />
        <div className="story-copy">
          <p className="eyebrow">Training that works with your dog, not against them.</p>
          <h2><em>Believe</em> what we believe.</h2>
          <p>
            Every dog is different. The key is understanding what makes them tick, tapping into their natural instincts and building skills that work in everyday life.
          </p>
          <p>No one-size-fits-all approach.</p>
          <p>No expectation of perfection.</p>
          <p>Just practical, kind training that helps you and your dog thrive together.</p>
        </div>
      </div>
      <div className="about-story about-story-graduation">
        <img
          className="about-photo about-photo-graduation"
          src={KelsGrad}
          aria-hidden="true"
          alt="Kelsey graduating with her Master of Environment and Conservation (science communications) degree"
        />
        <div className="story-copy">
          <p className="eyebrow">MY BACKGROUND.</p>
          <h2><em>Know</em> more about my background.</h2>
          <p>
            My background is in zoology and conservation, where understanding animal behaviour and the way animals interact with their environment is a big part of what I do.
          </p>
          <p><b>Qualifications</b></p>
          <ul>
            <li>Bachelor of Science (Zoology)</li>
            <li>Master of Environment and Conservation (science communications)</li>
            <li>Certificate IV in Animal Behaviour and Training (currently enrolled)</li>
            <li>Austin's Education Dog Training and Behaviour <a href="https://www.austinsdogtrainingeducation.com.au/" target="_blank" rel="noopener noreferrer">Course</a></li>
            <li>Conservation Detection Dog Handler</li>
          </ul>
          <p><b>Professional Experience</b></p>
          <ul>
            <li>3+ years working as a conservation scent detection dog handler</li>
            <li>Training operational scent detection dogs</li>
            <li>Training and supporting operational scent detection dog handlers</li>
          </ul>
          <h3>Always Learning</h3>
          <p>
            Our understanding of animal behaviour continues to evolve as new research emerges. I'm committed to staying up to date with the latest evidence and research, continually building my knowledge to ensure my approach reflects current understanding of how dogs learn and behave.
            <br />
            I'm currently completing a Certificate IV in Animal Behaviour and Training as part of that commitment to ongoing professional development.
          </p>
        </div>
      </div>
      <div className="about-story about-story-reversed about-story-koala">
        <img
          className="about-photo about-photo-koala"
          src={KelsKoala}
          aria-hidden="true"
        />
        <div className="story-copy">
          <p className="eyebrow">READY TO MAKE LIFE WITH YOUR DOG A LITTLE EASIER.</p>
          <h2><em>Connect</em> and lets chat!</h2>
          <p>
            Based in Werribee, I'm here to help you and your dog build a happier life together.
          </p>
        </div>
      </div>
      <div className="about-values" aria-label="PlayToZ values">
        <span>Curiosity first</span>
        <span>Progress at your pace</span>
        <span>More good days together</span>
      </div>
      <InLovingMemory />
    </section>
  )
}

export default AboutPage