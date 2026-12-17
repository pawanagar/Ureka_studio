import { useEffect, useMemo, useState } from 'react'
import templateSource from './site-template.html?raw'
import './site.css'
import './App.css'

const pages = [
  { id: 'home', path: '/', title: 'Ureka Studio | Digital Marketing & AI Video' },
  { id: 'marketing', path: '/digital-marketing', title: 'Digital Marketing | Ureka Studio' },
  { id: 'video', path: '/ai-video', title: 'AI Video Production | Ureka Studio' },
  { id: 'work', path: '/work', title: 'Our Work | Ureka Studio' },
  { id: 'pricing', path: '/pricing', title: 'Pricing | Ureka Studio' },
  { id: 'about', path: '/about', title: 'About | Ureka Studio' },
  { id: 'contact', path: '/contact', title: 'Contact | Ureka Studio' },
]

const assetNames = [
  'v01-ad-stop-juggling-16x9.jpg',
  'v02-ad-one-login-16x9.jpg',
  'v03-ad-sell-24x7-9x16.jpg',
  'v04-social-your-brand-16x9.jpg',
  'v05-launch-film-16x9.jpg',
  'v06-launch-film-9x16-a.jpg',
  'v07-launch-film-9x16-b.jpg',
  'v08-reel-3-steps-9x16.jpg',
  'v09-explainer-owner-guide-16x9-a.jpg',
  'v10-app-walkthrough-16x9.jpg',
  'v11-explainer-owner-guide-16x9-b.jpg',
  'v12-launch-film-quiz-16x9.jpg',
]

const imageDescriptions = [
  'A short ad about stopping the juggling of work',
  'A Ureka LMS ad about everything in one login',
  'A vertical ad showing a product available around the clock',
  'A Ureka LMS brand feature video',
  'A Ureka LMS launch film',
  'A vertical frame from the Ureka LMS launch film',
  'A second vertical frame from the Ureka LMS launch film',
  'A vertical three-step Reel',
  'An explainer for learning platform owners',
  'A walkthrough of the Ureka student app',
  'A second frame from the learning platform owner guide',
  'A quiz scene from the Ureka LMS launch film',
]

const videoNames = {
  1: 'ad-stop-juggling-16x9-0m24.mp4',
  3: 'ad-sell-24x7-9x16-0m24.mp4',
  4: 'social-your-brand-16x9-0m24.mp4',
  5: 'launch-film-16x9-0m46.mp4',
  6: 'launch-film-9x16-0m46.mp4',
  7: 'launch-film-9x16-0m46.mp4',
  8: 'reel-3-steps-9x16-0m24.mp4',
  9: 'explainer-owner-guide-16x9-6m45.mp4',
  10: 'app-walkthrough-16x9-4m10.mp4',
  11: 'explainer-owner-guide-16x9-6m45.mp4',
  12: 'launch-film-16x9-0m46.mp4',
}

const routeByNavigationKey = {
  marketing: '/digital-marketing',
  video: '/ai-video',
  work: '/work',
  pricing: '/pricing',
  about: '/about',
  contact: '/contact',
}

const footerLinks = {
  'Digital marketing retainer': '/digital-marketing',
  'AI video production': '/ai-video',
  Pricing: '/pricing',
  Work: '/work',
  About: '/about',
  Contact: '/contact',
  'ureka.dev ↗': 'https://ureka.dev',
  'Ureka CMS ↗': 'https://ureka.dev',
  '+91 96250 30157': 'tel:+919625030157',
  'info@ureka.dev': 'mailto:info@ureka.dev',
}

const whatsappUrl = 'https://wa.me/919625030157'

function getPage(pathname) {
  return pages.find((page) => page.path === pathname.replace(/\/$/, '') || page.path === pathname) ?? pages[0]
}

function setContactForm(form) {
  const fieldConfig = [
    { selector: '.field:nth-child(2) .in', name: 'name', type: 'text', required: true, autocomplete: 'name' },
    { selector: '.field:nth-child(3) .in', name: 'business', type: 'text', autocomplete: 'organization' },
    { selector: '.field:nth-child(4) .in', name: 'phone', type: 'tel', required: true, autocomplete: 'tel' },
    { selector: '.field:nth-child(5) .in', name: 'website', type: 'url', autocomplete: 'url' },
  ]

  fieldConfig.forEach(({ selector, ...config }) => {
    const placeholder = form.querySelector(selector)
    if (!placeholder) return

    const input = document.createElement('input')
    input.className = 'in'
    input.id = `contact-${config.name}`
    input.name = config.name
    input.type = config.type
    input.placeholder = placeholder.textContent.trim()
    input.required = Boolean(config.required)
    input.autocomplete = config.autocomplete
    placeholder.replaceWith(input)
    const label = input.parentElement.querySelector('label')
    if (label) label.htmlFor = input.id
  })

  const options = form.querySelectorAll('.opts .chip')
  options.forEach((chip, index) => {
    const label = document.createElement('label')
    label.className = chip.className
    label.append(chip.textContent.trim())

    const input = document.createElement('input')
    input.className = 'option-input'
    input.type = 'radio'
    input.name = 'service'
    input.value = chip.textContent.trim()
    input.checked = index === 0
    label.prepend(input)
    chip.replaceWith(label)
  })

  const goalsField = form.querySelector('.field .in.ta')
  if (goalsField) {
    const textarea = document.createElement('textarea')
    textarea.className = 'in ta'
    textarea.name = 'goals'
    textarea.placeholder = goalsField.textContent.trim()
    goalsField.replaceWith(textarea)
  }

  const submitLink = form.querySelector('a.btn')
  if (submitLink) {
    const submitButton = document.createElement('button')
    submitButton.className = submitLink.className
    submitButton.type = 'submit'
    submitButton.innerHTML = submitLink.innerHTML
    submitLink.replaceWith(submitButton)
  }
}

function renderPageMarkup(page) {
  const sourceDocument = new DOMParser().parseFromString(templateSource, 'text/html')
  const pageTemplate = sourceDocument.getElementById(`p-${page.id}`)
  if (!pageTemplate) return ''

  const container = document.createElement('div')
  container.innerHTML = pageTemplate.innerHTML
  const iconSprite = sourceDocument.querySelector('svg[width="0"]')?.cloneNode(true)
  if (iconSprite) {
    iconSprite.setAttribute('aria-hidden', 'true')
    iconSprite.setAttribute('focusable', 'false')
    container.prepend(iconSprite)
  }

  const aboutStatement = container.querySelector('.big-quote')
  if (aboutStatement) {
    const heading = document.createElement('h1')
    heading.className = aboutStatement.className
    heading.innerHTML = aboutStatement.innerHTML
    aboutStatement.replaceWith(heading)
  }

  container.querySelectorAll('[data-inc]').forEach((placeholder) => {
    const include = sourceDocument.getElementById(`inc-${placeholder.dataset.inc}`)
    if (include) placeholder.replaceWith(include.content.cloneNode(true))
  })

  container.querySelectorAll('img[src^="img/v"]').forEach((image) => {
    const match = image.getAttribute('src')?.match(/v(\d+)\.jpg$/)
    if (!match) return
    const assetIndex = Number(match[1]) - 1
    const assetName = assetNames[assetIndex]
    if (assetName) {
      image.src = `/ureka-studio/assets/images/${assetName}`
      image.alt = imageDescriptions[assetIndex]
      image.loading = 'lazy'

      const card = image.closest('.vid, .main, .c-phone')
      const videoName = videoNames[assetIndex + 1]
      if (card && videoName) {
        card.dataset.video = `/ureka-studio/assets/videos/${videoName}`
        const existingPlayButton = card.querySelector('.play')
        if (existingPlayButton || card.matches('.vid')) {
          const playButton = document.createElement('button')
          playButton.className = `${existingPlayButton?.className ?? 'play'} video-trigger`
          playButton.type = 'button'
          playButton.setAttribute('aria-label', `Play ${card.querySelector('.meta span')?.textContent.trim() || card.closest('.witem')?.querySelector('h3')?.textContent.trim() || 'Ureka Studio sample video'}`)
          if (existingPlayButton) existingPlayButton.replaceWith(playButton)
          else card.append(playButton)
        }
      }
    }
  })

  const burger = container.querySelector('.burger')
  if (burger) {
    const button = document.createElement('button')
    button.className = burger.className
    button.type = 'button'
    button.setAttribute('aria-label', 'Open navigation')
    button.innerHTML = burger.innerHTML
    burger.replaceWith(button)
  }

  container.querySelectorAll('.navlinks a[data-k]').forEach((link) => {
    link.href = routeByNavigationKey[link.dataset.k] ?? '/'
    if (link.dataset.k === page.id) link.classList.add('on')
  })

  container.querySelectorAll('.logo').forEach((link) => {
    link.href = '/'
  })

  container.querySelectorAll('.footer li').forEach((item) => {
    const label = item.textContent.trim()
    const href = footerLinks[label]
    if (!href) return

    const link = document.createElement('a')
    link.href = href
    link.textContent = label
    if (href.startsWith('http')) {
      link.target = '_blank'
      link.rel = 'noreferrer'
    }
    item.replaceChildren(link)
  })

  container.querySelectorAll('a').forEach((link) => {
    const label = link.textContent.trim().toLowerCase()
    if (link.hasAttribute('href')) return

    if (label.includes('info@ureka.dev')) {
      link.href = 'mailto:info@ureka.dev'
    } else if (label.includes('+91 96250 30157')) {
      link.href = 'tel:+919625030157'
    } else if (label.includes('ureka.dev')) {
      link.href = 'https://ureka.dev'
      link.target = '_blank'
      link.rel = 'noreferrer'
    } else if (label.includes('see plans') || label.includes('₹5,000')) {
      link.href = '/pricing'
    } else if (label.includes('explore marketing')) {
      link.href = '/digital-marketing'
    } else if (label.includes('explore ai video') || label.includes('watch samples')) {
      link.href = label.includes('watch samples') ? '#samples' : '/ai-video'
    } else if (label.includes('see all work')) {
      link.href = '/work'
    } else {
      link.href = `${whatsappUrl}?text=${encodeURIComponent('Hello, I would like to know more about Ureka Studio.')}`
      link.target = '_blank'
      link.rel = 'noreferrer'
    }
  })

  container.querySelectorAll('.filters .chip').forEach((filter) => {
    const button = document.createElement('button')
    button.className = filter.className
    button.type = 'button'
    button.textContent = filter.textContent.trim()
    filter.replaceWith(button)
  })

  const sampleSection = [...container.querySelectorAll('.sec')].find((section) =>
    section.querySelector('.samples'),
  )
  if (sampleSection) sampleSection.id = 'samples'

  const contactForm = container.querySelector('.form')
  if (contactForm) {
    const form = document.createElement('form')
    form.className = contactForm.className
    form.innerHTML = contactForm.innerHTML
    contactForm.replaceWith(form)
    setContactForm(form)
  }

  return container.innerHTML
}

function MobileMenu({ onClose }) {
  return (
    <div className="menu-backdrop" onClick={onClose}>
      <nav className="mobile-menu" aria-label="Mobile navigation" onClick={(event) => event.stopPropagation()}>
        <div className="mobile-menu-top">
          <a className="logo" href="/" onClick={onClose}>
            <span className="mk" />
            ureka <span className="tag">studio</span>
          </a>
          <button type="button" className="menu-close" aria-label="Close menu" onClick={onClose}>×</button>
        </div>
        <div className="mobile-menu-links">
          {pages.slice(1).map((page) => (
            <a key={page.id} href={page.path} onClick={onClose}>{page.id === 'marketing' ? 'Digital marketing' : page.id === 'video' ? 'AI video' : page.id[0].toUpperCase() + page.id.slice(1)}</a>
          ))}
        </div>
        <a
          className="btn menu-cta"
          href={`${whatsappUrl}?text=${encodeURIComponent('Hello, I would like a fixed quote from Ureka Studio.')}`}
          target="_blank"
          rel="noreferrer"
        >
          Get a fixed quote on WhatsApp
        </a>
        <a className="menu-call" href="tel:+919625030157">Call +91 96250 30157</a>
      </nav>
    </div>
  )
}

function App() {
  const page = getPage(window.location.pathname)
  const [menuOpen, setMenuOpen] = useState(false)
  const [videoToPlay, setVideoToPlay] = useState(null)
  const html = useMemo(() => renderPageMarkup(page), [page])

  useEffect(() => {
    document.title = page.title
  }, [page])

  useEffect(() => {
    if (!videoToPlay) return undefined

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    function closeOnEscape(event) {
      if (event.key === 'Escape') setVideoToPlay(null)
    }

    document.addEventListener('keydown', closeOnEscape)
    return () => {
      document.removeEventListener('keydown', closeOnEscape)
      document.body.style.overflow = previousOverflow
    }
  }, [videoToPlay])

  function handleClick(event) {
    const videoTrigger = event.target.closest('.video-trigger')
    if (videoTrigger) {
      const card = videoTrigger.closest('[data-video]')
      const video = card?.querySelector('img')
      if (card) {
        setVideoToPlay({
          src: card.dataset.video,
          title: videoTrigger.getAttribute('aria-label')?.replace(/^Play /, '') ?? 'Ureka Studio sample video',
          poster: video?.src,
        })
      }
      return
    }

    if (event.target.closest('.burger')) {
      setMenuOpen(true)
      return
    }

    const filter = event.target.closest('.filters .chip')
    if (filter) {
      const filters = filter.parentElement
      const selectedFilter = filter.textContent.trim()
      filters.querySelectorAll('.chip').forEach((button) => button.classList.remove('on'))
      filter.classList.add('on')

      const workSections = [...filters.closest('.site').querySelectorAll('.feat, .wgrid, .posts, .tpl')]

      workSections.forEach((section) => {
        const type = section.matches('.feat, .wgrid')
          ? 'Video'
          : section.matches('.posts')
            ? 'Social posts'
            : 'Blog and SEO'
        section.closest('section').hidden = selectedFilter !== 'All' && type !== selectedFilter
      })
      return
    }

    const question = event.target.closest('.qa h4')
    if (question) question.closest('.qa')?.classList.toggle('open')
  }

  function handleSubmit(event) {
    if (!event.target.matches('.form')) return
    event.preventDefault()

    const formData = new FormData(event.target)
    const message = [
      'Hello, I would like a written plan from Ureka Studio.',
      `Name: ${formData.get('name')}`,
      `Business: ${formData.get('business') || 'Not provided'}`,
      `WhatsApp: ${formData.get('phone')}`,
      `Website: ${formData.get('website') || 'Not provided'}`,
      `Interested in: ${formData.get('service')}`,
      `Goals: ${formData.get('goals') || 'Not provided'}`,
    ].join('\n')

    window.location.href = `${whatsappUrl}?text=${encodeURIComponent(message)}`
  }

  return (
    <>
      <main
        className="site"
        onClick={handleClick}
        onSubmit={handleSubmit}
        dangerouslySetInnerHTML={{ __html: html }}
      />
      {menuOpen && <MobileMenu onClose={() => setMenuOpen(false)} />}
      {videoToPlay && (
        <div className="video-backdrop" onClick={() => setVideoToPlay(null)}>
          <section
            className="video-modal"
            role="dialog"
            aria-modal="true"
            aria-label={videoToPlay.title}
            onClick={(event) => event.stopPropagation()}
          >
            <div className="video-modal-head">
              <h2>{videoToPlay.title}</h2>
              <button type="button" aria-label="Close video" onClick={() => setVideoToPlay(null)}>×</button>
            </div>
            <video key={videoToPlay.src} src={videoToPlay.src} poster={videoToPlay.poster} controls autoPlay playsInline />
          </section>
        </div>
      )}
    </>
  )
}

export default App
