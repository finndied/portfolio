import Kinotaro from './Kinotaro.jsx'
import { PortfolioHeader } from './kinotaro/Elements'
import { VisualSlider } from './kinotaro/Sliders'
import { cx } from './kinotaro/styles'
import React, { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { projects } from './projects'
import sizes from './media.json'


const fromDisk = window.location.protocol === 'file:'
const diskProject = document.documentElement.dataset.project || ''
const diskRoot = diskProject ? '../' : './'
const homeLink = fromDisk ? diskRoot + 'index.html' : '/'
const projectLink = (slug) => fromDisk ? diskRoot + slug + '/index.html' : '/' + slug + '/'
const asset = (file) => (fromDisk ? diskRoot : '/') + 'media/' + file

function Header() {
  return (
    <header className="top shell">
      <a className="brand" href={homeLink}>Илья</a>
      <nav aria-label="Основная навигация">
        <a href={homeLink + '#projects'}>Проекты</a>
        <a href={slug === 'kinotaro' ? homeLink + '#contacts' : '#contacts'}>Контакты <span aria-hidden="true">↗</span></a>
      </nav>
    </header>
  )
}

function ContactLinks({ arrows = false }) {
  return (
      <div className="contact-links">
        <a href="https://t.me/qwexkmmk" target="_blank" rel="noreferrer">Telegram {arrows && <span aria-hidden="true">↗</span>}</a>
        <a href="https://hh.ru/resume/0a43e06dff0bc693600039ed1f674b584c344c" target="_blank" rel="noreferrer">Резюме на hh.ru {arrows && <span aria-hidden="true">↗</span>}</a>
      </div>
  )
}

function Footer({ home = false }) {
  return (
    <footer id="contacts" className="contact shell">
      <h2>Контакты</h2>
      <ContactLinks arrows={!home} />
    </footer>
  )
}

function Image({ item, eager = false, lazy = false, className = '' }) {
  const [width, height] = sizes[item.file]
  return (
    <img className={className} src={asset(item.file)} width={width} height={height}
      loading={lazy ? 'lazy' : 'eager'} fetchPriority={eager ? 'high' : undefined}
      decoding={eager ? 'auto' : 'async'} alt={item.alt} />
  )
}

function Video({ item }) {
  const ref = useRef(null)
  const motion = useRef(null)
  const visible = useRef(false)
  const choice = useRef('auto')
  const [playing, setPlaying] = useState(false)
  const [failed, setFailed] = useState(false)
  const [width, height] = sizes[item.file]
  const poster = asset(item.file.replace(/\.mp4$/, '.webp'))

  function sync(forceManual = false) {
    const video = ref.current
    if (!video) return
    const auto = choice.current === 'auto' && !motion.current?.matches
    const inView = visible.current || forceManual
    const shouldPlay = inView && !document.hidden && (choice.current === 'play' || auto)
    video.autoplay = inView && auto
    if (!shouldPlay) {
      video.pause()
      return
    }
    if (!video.getAttribute('src')) video.src = asset(item.file)
    video.play().catch(() => {})
  }

  useEffect(() => {
    motion.current = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => sync()
    const observer = new IntersectionObserver(([entry]) => {
      visible.current = entry.isIntersecting && entry.intersectionRatio >= 0.08
      update()
    }, { threshold: [0, 0.08] })
    observer.observe(ref.current)
    motion.current.addEventListener('change', update)
    document.addEventListener('visibilitychange', update)
    return () => {
      observer.disconnect()
      motion.current.removeEventListener('change', update)
      document.removeEventListener('visibilitychange', update)
    }
  }, [])

  function toggle() {
    const video = ref.current
    choice.current = video.paused ? 'play' : 'pause'
    sync(choice.current === 'play')
  }

  return (
    <figure className="media video" style={{ '--video-ratio': width / height }}>
      <div className="video-frame" data-video-snap style={{ aspectRatio: width + ' / ' + height }}>
        <video ref={ref} loop muted playsInline preload="none" poster={poster} width={width} height={height}
          aria-label={item.alt} onPlaying={() => setPlaying(true)} onPause={() => setPlaying(false)}
          onError={() => { setFailed(true); setPlaying(false) }} />
        {failed && <p className="media-error" role="status">Не удалось загрузить видео</p>}
        <button type="button" className="play" onClick={toggle} disabled={failed}
          aria-label={(playing ? 'Пауза' : 'Воспроизвести') + ' — ' + item.alt}>
          <span aria-hidden="true" className={playing ? 'pause-mark' : 'play-mark'} />
        </button>
      </div>
      {item.caption && <figcaption>{item.caption}</figcaption>}
    </figure>
  )
}

function ImageDialog({ item, close }) {
  const ref = useRef(null)
  useEffect(() => {
    ref.current.showModal()
  }, [])
  return (
    <dialog ref={ref} className="lightbox" aria-label={item.alt} onClose={close}
      onClick={(event) => { if (event.target === event.currentTarget) ref.current.close() }}>
      <button type="button" autoFocus aria-label="Закрыть" onClick={() => ref.current.close()}>×</button>
      <Image item={item} eager />
      <p>{item.caption || item.alt}</p>
    </dialog>
  )
}

function Media({ item, open, eager }) {
  if (item.file.endsWith('.mp4')) return <Video item={item} />
  return (
    <figure className="media">
      {item.zoom
        ? <button className="zoom" type="button" aria-label={'Увеличить — ' + item.alt} onClick={() => open(item)}>
            <Image item={item} eager={eager} />
          </button>
        : <Image item={item} eager={eager} />}
      {item.caption && <figcaption>{item.caption}</figcaption>}
    </figure>
  )
}

function CaseHeader({ project }) {
  return (
    <div className={`case-head shell ${project.role ? 'case-head-featured' : ''}`}>
      <h1>{project.title}</h1>
      <div className="case-lead">
        <p>{project.subtitle}</p>
        {project.role ? (
          <dl className="case-facts">
            <div><dt>Статус</dt><dd>{project.meta}</dd></div>
            <div><dt>Моя роль</dt><dd>{project.role}</dd></div>
          </dl>
        ) : <p className="small">{project.meta}</p>}
      </div>
    </div>
  )
}

function CasePage({ project }) {
  const [enlarged, setEnlarged] = useState(null)
  return (
    <>
      <PortfolioHeader />
      <main id="main">
        <article className={`case case-${project.slug}`}>
          <header className="case-hero">
            <CaseHeader project={project} />
            <div className="case-cover">
              <Media item={project.cover} open={setEnlarged} eager />
            </div>
          </header>
          {project.chapters.map(({ id, title, text, rows }, index) => (
            <section className={`chapter ${title ? '' : 'chapter-media-only'}`} id={id} key={id}
              aria-labelledby={title ? id + '-title' : undefined}
              aria-label={title ? undefined : rows[0].items[0].alt}>
              {title && (
                <div className={cx('kt-copy chapter-head')}>
                  {project.numbered && <span className="chapter-number small">{String(index + 1).padStart(2, '0')} /</span>}
                  <h2 id={id + '-title'} data-text-reveal>{title}</h2>
                  {text && <p data-text-reveal>{text}</p>}
                </div>
              )}
              {rows.map((row, rowIndex) => (
                <div key={rowIndex} className={`media-row shell ${row.layout || ''}`}>
                  {row.title && <h3>{row.title}</h3>}
                  {row.layout === 'carousel' ? (
                    <VisualSlider compact imageSource={asset} slides={row.items.map(item => ({ ...item, title: item.caption || item.alt }))}
                      renderSlide={(item, active) => active
                        ? <Media item={{ ...item, caption: null }} open={setEnlarged} />
                        : <Image item={{ ...item, alt: '' }} />} />
                  ) : <div className="media-grid">
                    {row.items.map((item) => <Media key={item.file} item={item} open={setEnlarged} />)}
                    {row.notes && (
                      <dl className="media-notes" aria-label="Детали лицевой стороны">
                        {row.notes.map(([term, meaning]) => (
                          <div key={term}><dt>{term}</dt><dd>{meaning}</dd></div>
                        ))}
                      </dl>
                    )}
                  </div>}
                </div>
              ))}
            </section>
          ))}
          <section aria-label={project.creditTitle || 'Об авторе проекта'} className="case-end shell">
            {project.credit && (
              <div>
                {project.creditTitle && <h2>{project.creditTitle}</h2>}
                <p>{project.credit}</p>
              </div>
            )}
            <a href={homeLink + '#projects'}>← Все проекты</a>
          </section>
        </article>
      </main>
      <Footer />
      {enlarged && <ImageDialog item={enlarged} close={() => setEnlarged(null)} />}
    </>
  )
}


function KinotaroPage({ project }) {
  const [enlarged, setEnlarged] = useState(null)
  const showMedia = (item) => <Media key={item.file} item={item} open={setEnlarged} />

  return (
    <>
      <Header />
      <main id="main" className="kinotaro-page">
        <h1 className="kinotaro-title">{project.title}</h1>
        <div className="kinotaro-hero">{showMedia(project.hero)}</div>
        <div className="kinotaro-intro kinotaro-copy" id="concept">
          <dl className="kinotaro-facts">
            {project.facts.map(([label, value]) => (
              <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
            ))}
          </dl>
          <p>{project.intro}</p>
        </div>

        {project.chapters.map(({ id, title, text, rows }) => (
          <section className="kinotaro-group" key={id} id={id} aria-labelledby={id + '-title'}>
            <div className="kinotaro-copy kinotaro-chapter">
              <h2 id={id + '-title'}>{title}</h2>
              <p>{text}</p>
            </div>
            <div className="kinotaro-media">
              {rows.map(({ items, layout }, index) => (
                <div className={`kinotaro-row ${layout ?? ''}`} key={index}
                  id={layout === 'square-duo' ? 'symbols' : undefined}>
                  {items.map(showMedia)}
                </div>
              ))}
            </div>
          </section>
        ))}

        <div className="kinotaro-outro" id="final">{showMedia(project.outro)}</div>
        <section className="kinotaro-copy kinotaro-credit" aria-labelledby="kinotaro-role">
          <h2 id="kinotaro-role">Моя роль</h2>
          <p>{project.role}</p>
          <a href={homeLink + '#projects'}>Все проекты <span aria-hidden="true">↗</span></a>
        </section>
      </main>
      {enlarged && <ImageDialog item={enlarged} close={() => setEnlarged(null)} />}
    </>
  )
}


function Home() {
  const projectTrack = useRef(null)
  const [activeProject, setActiveProject] = useState(0)

  useEffect(() => {
    const track = projectTrack.current
    const cards = Array.from(track.querySelectorAll('.project-preview'))
    const caption = track.querySelector('.home-project-details')
    const desktop = window.matchMedia('(min-width: 701px)')
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let frame = 0

    const update = () => {
      frame = 0
      const center = window.innerHeight / 2
      let nearest = 0
      let distance = Infinity
      let coverCenter = center
      let halfHeight = 0
      cards.forEach((card, index) => {
        const { top, height } = card.getBoundingClientRect()
        const offset = Math.abs(top + height / 2 - center)
        const progress = 1 - Math.min(1, offset / (center + height / 2))
        const eased = progress * progress * (3 - 2 * progress)
        const scale = desktop.matches && !reducedMotion.matches ? .65 + .35 * eased : 1
        card.style.setProperty('--cover-scale', scale)
        if (offset < distance) {
          distance = offset
          nearest = index
          coverCenter = top + height / 2
          halfHeight = height * scale / 2
        }
      })
      const inset = Math.min(halfHeight, caption.offsetHeight / 2)
      const range = halfHeight - inset
      const position = Math.max(coverCenter - range, Math.min(center, coverCenter + range))
      caption.style.setProperty('--caption-offset', (position - caption.getBoundingClientRect().top) + 'px')
      setActiveProject(nearest)
    }

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    reducedMotion.addEventListener('change', schedule)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      reducedMotion.removeEventListener('change', schedule)
    }
  }, [])

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let frame = 0
    let target = 0
    let position = 0
    let previousTime = 0

    const stop = () => {
      cancelAnimationFrame(frame)
      frame = 0
      previousTime = 0
    }

    const tick = (time) => {
      const elapsed = previousTime ? time - previousTime : 16
      previousTime = time
      position += (target - position) * (1 - Math.exp(-elapsed / 130))
      const settled = Math.abs(target - position) < 1
      window.scrollTo({ top: settled ? target : position, behavior: 'instant' })
      if (settled) stop()
      else frame = requestAnimationFrame(tick)
    }

    const wheel = (event) => {
      if (reducedMotion.matches || event.defaultPrevented || !event.cancelable || event.ctrlKey || event.shiftKey) return
      if (document.querySelector('#home-contact-popover:popover-open')) return
      const mode = event.deltaMode
      const { deltaX, deltaY } = event
      if (!deltaY || Math.abs(deltaX) > Math.abs(deltaY)) return
      const limit = document.documentElement.scrollHeight - window.innerHeight
      if (limit <= 0) return

      if (!frame || Math.sign(deltaY) !== Math.sign(target - position)) {
        position = target = window.scrollY
      }
      const unit = mode === 1 ? 16 : mode === 2 ? window.innerHeight : 1
      const step = deltaY * unit
      target = Math.max(0, Math.min(limit, target + step * 1.35))
      event.preventDefault()
      if (!frame) frame = requestAnimationFrame(tick)
    }

    const interruptions = ['pointerdown', 'touchstart', 'keydown', 'hashchange', 'resize']
    document.addEventListener('wheel', wheel, { passive: false, capture: true })
    interruptions.forEach(type => window.addEventListener(type, stop))
    reducedMotion.addEventListener('change', stop)
    return () => {
      stop()
      document.removeEventListener('wheel', wheel, true)
      interruptions.forEach(type => window.removeEventListener(type, stop))
      reducedMotion.removeEventListener('change', stop)
    }
  }, [])

  const visibleProjects = projects.filter(({ slug }) => slug !== 'motion')
  const focusedProject = visibleProjects[activeProject]
  const moveOpenBadge = (event) => {
    const badge = event.currentTarget.querySelector('.project-open-badge')
    const left = Math.max(4, Math.min(event.clientX - badge.offsetWidth / 2, window.innerWidth - badge.offsetWidth - 4))
    const top = Math.max(4, Math.min(event.clientY - badge.offsetHeight / 2, window.innerHeight - badge.offsetHeight - 4))
    badge.style.transform = 'translate3d(' + left + 'px, ' + top + 'px, 0)'
    if (event.type === 'pointerenter') {
      badge.getAnimations().forEach(animation => animation.cancel())
    }
  }
  return (
    <>
      <PortfolioHeader home />
      <div id="home-contact-popover" popover="auto" aria-labelledby="contact-popup-title" role="region">
        <button className="home-contact-close" type="button" popoverTarget="home-contact-popover" popoverTargetAction="hide" aria-label="Закрыть контакты">×</button>
        <h2 id="contact-popup-title">Контакты</h2>
        <ContactLinks />
      </div>
      <main id="main" className="shell">
        <section className="home-bio" aria-labelledby="home-title">
          <h1 id="home-title">Илья, графический дизайнер</h1>
          <p>Разрабатываю визуальные концепции и адаптирую их под разные форматы: плакаты, баннеры и сторис. Рисую иллюстрации и графику для интерфейсов, делаю анимацию для цифровых проектов.</p>
          <div className="home-bio-experience">
            <section>
              <h2>Сейчас · Типография ЗСЭТ</h2>
              <p>Создаю и адаптирую этикетки для продуктов, напитков и косметики. Готовлю макеты к флексопечати с учётом размеров, контура высечки и требований к цвету.</p>
            </section>
            <section>
              <h2>Раньше · Forward Development</h2>
              <p>Разработал визуальную концепцию и отрисовал графику для 12 обучающих мини-игр «Forward. Дорога без опасности». Для «Интерактивной автошколы» оформлял плакаты и стенды. Также создавал рекламные материалы, элементы интерфейсов и 2D-анимацию.</p>
            </section>
          </div>
        </section>

        <section id="projects" className="work" aria-labelledby="work-title">
          <h2 id="work-title" className="work-title">Проекты</h2>
          <div className="work-list" id="home-project-track" ref={projectTrack}>
            <div className="home-project-covers">
            {visibleProjects.map(project => (
              <article key={project.slug} className="project-preview">
                <a className="project-link" href={projectLink(project.slug)} aria-label={project.short || project.title}
                  onPointerEnter={moveOpenBadge} onPointerMove={moveOpenBadge}>
                  <span className="project-open-badge" aria-hidden="true">открыть</span>
                  <Image item={project.preview || project.cover} lazy />
                  <div className="project-caption">
                    <div><h3>{project.short || project.title}</h3><p>{project.subtitle}</p></div>
                  </div>
                </a>
              </article>
            ))}
            </div>
            <div className="home-project-details" aria-hidden="true">
              <div>
                <h3>{focusedProject.short || focusedProject.title}</h3>
                <p>{focusedProject.subtitle}</p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer home />
    </>
  )
}

const slug = fromDisk ? diskProject : window.location.pathname.replace(/^\/+|\/+$/g, '')
const project = projects.find((entry) => entry.slug === slug)
if (project) document.title = project.title
if (slug && !project) document.title = 'Страница не найдена — Илья'

function App() {
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1))
    if (id) document.getElementById(id)?.scrollIntoView({ behavior: slug ? 'instant' : 'auto' })
  }, [])
  useEffect(() => {
    if (!window.IntersectionObserver || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const blocks = document.querySelectorAll('[data-text-reveal]')
    const observer = new IntersectionObserver((entries) => {
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting) continue
        target.dataset.textReveal = 'visible'
        observer.unobserve(target)
      }
    }, { rootMargin: '0px 0px -24px 0px' })

    for (const block of blocks) {
      block.dataset.textReveal = 'pending'
      observer.observe(block)
    }

    return () => observer.disconnect()
  }, [])
  useEffect(() => {
    const videos = document.querySelectorAll('[data-video-snap] video')
    if (!videos.length) return

    let scrollTimer
    let animation
    const cancelAlignment = () => {
      cancelAnimationFrame(animation)
      animation = undefined
    }

    let previousAttempt
    const alignNearbyVideo = () => {
      const viewport = window.visualViewport
      const viewportHeight = viewport?.height ?? document.documentElement.clientHeight
      const viewportTop = viewport?.offsetTop ?? 0
      const center = viewportTop + viewportHeight / 2
      let closestVideo
      let closestDistance = Infinity
      let closestOffset = 0

      for (const video of videos) {
        const group = video.closest('[data-video-snap-group]')
        const target = group && group.getBoundingClientRect().height <= viewportHeight ? group : video
        const { top, bottom, height } = target.getBoundingClientRect()
        if (!height) continue

        const offset = (top + bottom) / 2 - center
        const distance = Math.abs(offset)
        const visibleHeight = Math.min(bottom, viewportTop + viewportHeight) - Math.max(top, viewportTop)
        const nearlyVisible = visibleHeight >= Math.min(height, viewportHeight) * 0.9
        const reach = nearlyVisible ? viewportHeight * 0.2 : Math.min(96, viewportHeight * 0.12)
        if (distance <= reach && distance < closestDistance) {
          closestVideo = target
          closestDistance = distance
          closestOffset = offset
        }
      }

      if (!closestVideo || closestDistance <= 1) {
        previousAttempt = undefined
        return
      }

      // Avoid retrying indefinitely when the page itself has hit a scroll limit.
      if (previousAttempt?.video === closestVideo && previousAttempt.scrollY === window.scrollY) return
      previousAttempt = { video: closestVideo, scrollY: window.scrollY }
      const finish = () => closestVideo.scrollIntoView({ block: 'center', inline: 'nearest', behavior: 'instant' })
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        finish()
        return
      }

      const start = window.scrollY
      const startedAt = performance.now()
      const animate = (now) => {
        const progress = Math.min(1, (now - startedAt) / 580)
        const eased = progress * progress * (3 - 2 * progress)
        if (progress === 1) {
          animation = undefined
          finish()
          return
        }
        window.scrollTo({ top: start + closestOffset * eased, behavior: 'instant' })
        animation = requestAnimationFrame(animate)
      }
      animation = requestAnimationFrame(animate)
    }

    const waitForScrollStop = () => {
      if (animation !== undefined) return
      window.clearTimeout(scrollTimer)
      scrollTimer = window.setTimeout(alignNearbyVideo, 180)
    }
    const resize = () => {
      cancelAlignment()
      previousAttempt = undefined
      waitForScrollStop()
    }

    const inputs = ['wheel', 'touchstart', 'pointerdown', 'keydown']
    const interrupt = () => {
      cancelAlignment()
      waitForScrollStop()
    }
    inputs.forEach(type => window.addEventListener(type, interrupt, { passive: true }))
    const videoSizes = new ResizeObserver(resize)
    videos.forEach(video => videoSizes.observe(video))
    window.addEventListener('scroll', waitForScrollStop, { passive: true })
    window.visualViewport?.addEventListener('resize', resize)
    return () => {
      cancelAlignment()
      inputs.forEach(type => window.removeEventListener(type, interrupt))
      videoSizes.disconnect()
      window.removeEventListener('scroll', waitForScrollStop)
      window.visualViewport?.removeEventListener('resize', resize)
      window.clearTimeout(scrollTimer)
    }
  }, [])
  return (
    <div id={slug ? undefined : 'top'} className={slug === 'kinotaro' ? 'site site-kinotaro' : !slug ? 'site site-home' : project ? 'site dark site-case' : 'site'}>
      <a className="skip" href="#main">К содержанию</a>
      {slug === 'kinotaro' ? <Kinotaro /> : project ? <CasePage project={project} /> : !slug ? <Home /> :
        <><Header /><main id="main" className="shell notfound"><h1>Страница не найдена</h1><a href={homeLink + "#projects"}>Все проекты</a></main><Footer /></>}
    </div>
  )
}

createRoot(document.getElementById('root')).render(<App />)






