// main.ts

import './style.css'

/* ======================================================
   IMPERIAL DATA
====================================================== */

const housesData = [

  {

  id: 'han',
  symbol: '虎',
  title: 'HOUSE HAN',
  subtitle: 'Crimson Tiger',

  description:
    'Strategic aristocracy inspired by Korean imperial discipline and sovereign military refinement.',

  doctrine:
    'House Han values military intelligence, strategic doctrine, sovereign discipline, and ceremonial defense.',

  alliance:
    'Maintains strong influence within the Imperial Royal Council.',

  authority:
    'Supreme authority over ceremonial military operations and sovereign protection.',

  aesthetic:
    'Black steel, crimson silk, gold insignias, and imperial tactical attire.'
},

  {
    id: 'vanheix',
    symbol: '龍',
    title: 'HOUSE VANHEIX',
    subtitle: 'Sapphire Dragon',
    description:
      'Intellectual nobility devoted to diplomacy, imperial strategy, and constitutional wisdom.'
  },

  {
    id: 'seine',
    symbol: '♔',
    title: 'HOUSE SEINE',
    subtitle: 'Golden Lion',
    description:
      'French-inspired aristocratic luxury representing influence, wealth, and ceremonial prestige.'
  },

  {
    id: 'fevenssie',
    symbol: '🜂',
    title: 'HOUSE FEVENSSIE',
    subtitle: 'Royal Eagle',
    description:
      'Ceremonial authority rooted in sovereign continuity and classical imperial traditions.'
  }
]

const registryData = [
  {
    name: 'Grand Prince Aether',
    house: 'House Vanheix',
    title: 'Imperial Strategist',
    description:
      'Advisor to the Imperial Council and heir to the Sapphire Dragon lineage.',
    details:
      'Specialized in constitutional doctrine, succession continuity, and imperial diplomatic intelligence.'
  },

  {
    name: 'Lady Seraphine',
    house: 'House Seine',
    title: 'Royal Diplomat',
    description:
      'Representative of aristocratic ceremonial diplomacy.',
    details:
      'Maintains ceremonial alliances, imperial etiquette systems, and noble coordination.'
  },

  {
    name: 'Lord Kael',
    house: 'House Han',
    title: 'Ceremonial Commander',
    description:
      'Guardian of military ceremonial structure and sovereign protection traditions.',
    details:
      'Oversees ceremonial military conduct, noble security protocols, and royal procession standards.'
  }
]

const archiveData = [
  {
    title: 'Imperial Doctrine',
    content:
      'The constitutional philosophy preserving sovereign legitimacy, succession continuity, and aristocratic order.'
  },

  {
    title: 'Royal Hierarchy',
    content:
      'The structure of noble authority, constitutional offices, ceremonial governance, and succession law.'
  },

  {
    title: 'Ceremonial Traditions',
    content:
      'Historical ceremonies, sovereign customs, aristocratic rites, and imperial protocols.'
  }
]

/* ======================================================
   APP
====================================================== */

const app = document.querySelector<HTMLDivElement>('#app')

if (!app) {
  throw new Error('App root not found.')
}

app.innerHTML = `
<div class="cursor-glow"></div>

<div
  class="access-screen"
  id="accessScreen"
>

  <div class="access-panel">

    <div class="access-crown">
      ♛
    </div>

    <h1>
      IMPERIAL ACCESS
    </h1>

    <p>
      ENTER SOVEREIGN ACCESS KEY
    </p>

    <input
      type="password"
      id="accessInput"
      placeholder="Access Key"
    />

    <button
      id="accessButton"
      class="primary-btn"
    >
      AUTHORIZE
    </button>

    <span id="accessMessage">
    </span>

  </div>

</div>

<div class="loading-screen" id="loadingScreen">

  <div class="loading-content">

  <div class="loading-crown">
    ♛
  </div>

  <h1>
    THE SOVEREIGNTY
  </h1>

  <div class="loading-line"></div>

  <div
    class="boot-log"
    id="bootLog"
  ></div>

</div>

</div>

<div class="sovereignty">

  <!-- BACKGROUNDS -->

  <div class="background-grid"></div>

  <div class="background-noise"></div>

  <div class="background-glow glow-1"></div>
  <div class="background-glow glow-2"></div>
  <div class="background-glow glow-3"></div>

  <div class="particles" id="particles"></div>

  <!-- MODAL -->

  <div class="imperial-modal" id="imperialModal">

    <div class="modal-backdrop"></div>

    <div class="modal-content">

      <button
        class="modal-close"
        id="modalClose"
      >
        ✕
      </button>

      <div id="modalBody"></div>

    </div>

  </div>

<!-- COMMAND CENTER OVERLAY -->

<div
  class="command-center"
  id="commandCenter"
>

  <div
    class="command-backdrop"
    id="commandBackdrop"
  ></div>

  <div class="command-panel">

    <div class="command-header">

      <div>
        <span>
          IMPERIAL SYSTEM
        </span>

        <h2>
          COMMAND CENTER
        </h2>
      </div>

      <button
        class="command-close"
        id="commandClose"
      >
        ✕
      </button>

    </div>

    <div class="command-grid">

      <button class="command-card">
        IMPERIAL STATUS
      </button>

      <button class="command-card">
        HOUSE DOSSIERS
      </button>

      <button class="command-card">
        ROYAL ARCHIVES
      </button>

      <button class="command-card">
        NOBLE REGISTRY
      </button>

    </div>

  </div>

</div>

<!-- HOUSE DOSSIER MODAL -->

<div
  class="dossier-modal"
  id="dossierModal"
>

  <div
    class="dossier-backdrop"
    id="dossierBackdrop"
  ></div>

  <div class="dossier-container">

    <button
      class="dossier-close"
      id="dossierClose"
    >
      ✕
    </button>

    <div id="dossierContent"></div>

  </div>

</div>

  <!-- COMMAND CENTER -->

  <button
    class="command-trigger"
    id="commandTrigger"
  >
    IMPERIAL COMMAND
  </button>

  <button
  class="sound-toggle"
  id="soundToggle"
>
  ♫
</button>

  <div
    class="command-center"
    id="commandCenter"
  >

    <div class="command-backdrop"></div>

    <div class="command-panel">

      <div class="command-header">

        <div>

          <span>
            IMPERIAL OPERATING SYSTEM
          </span>

          <h2>
            COMMAND CENTER
          </h2>

        </div>

        <button
          class="command-close"
          id="commandClose"
        >
          ✕
        </button>

      </div>

      <div class="command-grid">

        <button
          class="command-card"
          data-target="hero"
        >
          IMPERIAL GATE
        </button>

        <button
          class="command-card"
          data-target="empire"
        >
          THE EMPIRE
        </button>

        <button
          class="command-card"
          data-target="houses"
        >
          GREAT HOUSES
        </button>

        <button
          class="command-card"
          data-target="castle"
        >
          CASTLE VANYX
        </button>

        <button
          class="command-card"
          data-target="lineage"
        >
          SOVEREIGN LINEAGE
        </button>

        <button
          class="command-card"
          data-target="archives"
        >
          IMPERIAL ARCHIVES
        </button>

        <button
          class="command-card"
          data-target="registry"
        >
          NOBLE REGISTRY
        </button>

      </div>

    </div>

  </div>

  <!-- MOBILE -->

  <button
    class="mobile-toggle"
    id="mobileToggle"
    aria-label="Toggle Navigation"
  >
    ☰
  </button>

  <!-- SIDEBAR -->

  <aside
    class="sidebar"
    id="sidebar"
  >

    <div class="sidebar-top">

      <div class="crown">
        ♛
      </div>

      <div>
        <h2>THE SOVEREIGNTY</h2>
        <span>Imperial Constitutional Archive</span>
      </div>

    </div>

    <nav class="nav">

      <a href="#hero" class="nav-link active">
        <span>01</span>
        Home
      </a>

      <a href="#empire" class="nav-link">
        <span>02</span>
        Empire
      </a>

      <a href="#houses" class="nav-link">
        <span>03</span>
        Houses
      </a>

      <a href="#castle" class="nav-link">
        <span>04</span>
        Castle
      </a>

      <a href="#lineage" class="nav-link">
        <span>05</span>
        Lineage
      </a>

      <a href="#archives" class="nav-link">
        <span>06</span>
        Archives
      </a>

      <a href="#registry" class="nav-link">
        <span>07</span>
        Registry
      </a>

    </nav>

    <div class="sidebar-footer">

  <div class="status-dot"></div>

  <div class="system-status">

    <p>
      Imperial Public Network
    </p>

    <span id="liveClock">
      00:00:00
    </span>

  </div>

</div>

  </aside>

  <!-- MAIN -->

  <main class="main">

    <!-- HERO -->

    <section
      class="hero reveal"
      id="hero"
    >

      <div class="hero-rings"></div>

      <div class="hero-content">

        <div class="hero-badge">
          FUTURISTIC CONSTITUTIONAL IMPERIAL MONARCHY
        </div>

        <h1>
          THE SOVEREIGNTY
        </h1>

        <p class="hero-subtitle">
          A cinematic aristocratic civilization founded upon sovereign continuity,
          constitutional legitimacy, noble bloodlines, and imperial prestige.
        </p>

        <div class="hero-actions">

          <button
            class="primary-btn"
            id="enterEmpire"
          >
            ENTER THE EMPIRE
          </button>

          <button class="secondary-btn">
            IMPERIAL ARCHIVES
          </button>

        </div>

      </div>

      <div class="hero-scroll">
        SCROLL
      </div>

    </section>

    <!-- EMPIRE -->

    <section
      class="section reveal"
      id="empire"
    >

      <div class="section-header">

        <span>01</span>

        <h2>
          THE EMPIRE
        </h2>

      </div>

      <div class="glass-card">

        <p class="empire-description">
          The Sovereignty exists as a futuristic constitutional monarchy where
          aristocratic refinement, ceremonial governance, imperial doctrine,
          and noble hierarchy coexist within a sovereign civilization.
        </p>

        <div class="empire-grid">

          <div class="mini-card">
            <h3>Imperial Governance</h3>
            <p>
              Constitutional leadership preserving sovereign continuity.
            </p>
          </div>

          <div class="mini-card">
            <h3>Aristocratic Houses</h3>
            <p>
              Noble bloodlines shaping imperial influence and tradition.
            </p>
          </div>

          <div class="mini-card">
            <h3>Imperial Doctrine</h3>
            <p>
              Philosophies guiding succession, legitimacy, and order.
            </p>
          </div>

        </div>

      </div>

    </section>

    <!-- HOUSES -->

    <section
      class="section reveal"
      id="houses"
    >

      <div class="section-header">

        <span>02</span>

        <h2>
          THE FOUR GREAT HOUSES
        </h2>

      </div>

      <div class="houses-grid">

        ${housesData.map(house => `
          <div class="house-card ${house.id}">

            <div class="house-banner"></div>

            <div class="house-symbol">
              ${house.symbol}
            </div>

            <h3>
              ${house.title}
            </h3>

            <span>
              ${house.subtitle}
            </span>

            <p>
              ${house.description}
            </p>

          </div>
        `).join('')}

      </div>

    </section>

    <!-- CASTLE -->

    <section
      class="section reveal"
      id="castle"
    >

      <div class="section-header">

        <span>03</span>

        <h2>
          CASTLE VANYX
        </h2>

      </div>

      <div class="glass-card">

        <div class="castle-grid">

          <div class="castle-card">
            <h3>Sovereign King</h3>
            <p>
              Supreme constitutional authority of the empire.
            </p>
          </div>

          <div class="castle-card">
            <h3>Sovereign Queen</h3>
            <p>
              Guardian of royal continuity and imperial legitimacy.
            </p>
          </div>

          <div class="castle-card">
            <h3>Crown Prince / Princess</h3>
            <p>
              Direct successor to the Imperial Crown.
            </p>
          </div>

          <div class="castle-card">
            <h3>Imperial Royal Council</h3>
            <p>
              Constitutional leadership governing imperial affairs.
            </p>
          </div>

        </div>

      </div>

    </section>

    <!-- LINEAGE -->

    <section
      class="section reveal"
      id="lineage"
    >

      <div class="section-header">

        <span>04</span>

        <h2>
          SOVEREIGN LINEAGE
        </h2>

      </div>

      <div class="timeline">

        <div class="timeline-item">

          <div class="timeline-dot"></div>

          <div class="timeline-content">

            <h3>1st Sovereign Era</h3>

            <p>
              Foundation of the Constitutional Imperial Doctrine.
            </p>

          </div>

        </div>

        <div class="timeline-item">

          <div class="timeline-dot"></div>

          <div class="timeline-content">

            <h3>Imperial Expansion Era</h3>

            <p>
              Rise of the Great Houses and succession governance.
            </p>

          </div>

        </div>

      </div>

    </section>

    <!-- ARCHIVES -->

    <section
      class="section reveal"
      id="archives"
    >

      <div class="section-header">

        <span>05</span>

        <h2>
          IMPERIAL ARCHIVES
        </h2>

      </div>

      <div class="archive-grid">

        ${archiveData.map(archive => `
          <details class="archive-card">

            <summary>
              ${archive.title}
            </summary>

            <p>
              ${archive.content}
            </p>

          </details>
        `).join('')}

      </div>

    </section>

    <!-- REGISTRY -->

    <section
      class="section reveal"
      id="registry"
    >

      <div class="section-header">

        <span>06</span>

        <h2>
          NOBLE REGISTRY
        </h2>

      </div>

      <div class="registry-grid">

        ${registryData.map((member, index) => `
          <div
            class="profile-card"
            data-member="${index}"
          >

            <div class="profile-rank">
              VERIFIED NOBILITY
            </div>

            <div class="portrait"></div>

            <h3>
              ${member.name}
            </h3>

            <span>
              ${member.house}
            </span>

            <p>
              ${member.description}
            </p>

          </div>
        `).join('')}

      </div>

    </section>

    <!-- FOOTER -->

<!-- IMPERIAL TERMINAL -->

<section
  class="section reveal"
  id="terminal"
>

  <div class="section-header">

    <span>07</span>

    <h2>
      IMPERIAL TERMINAL
    </h2>

  </div>

  <div class="terminal-window">

    <div class="terminal-top">

      <div class="terminal-dots">
        <span></span>
        <span></span>
        <span></span>
      </div>

      <p>
        sovereignty.os
      </p>

    </div>

    <div
      class="terminal-body"
      id="terminalBody"
    >

      <div class="terminal-line">
        SYSTEM INITIALIZED...
      </div>

    </div>

    <div class="terminal-input-area">

      <span class="terminal-prefix">
        sovereign@empire:~$
      </span>

      <input
        type="text"
        id="terminalInput"
        placeholder="Enter imperial command..."
      />

    </div>

  </div>

</section>

    <footer class="footer">

      <h3>
        THE SOVEREIGNTY
      </h3>

      <p>
        The Sovereignty is a fictional roleplay-based constitutional
        imperial universe created for entertainment and worldbuilding.
      </p>

      <p>
        All governments, organizations, noble houses, titles,
        characters, archives, and profiles are entirely fictional.
      </p>

      <span>
        © V1 Imperial Public Archive
      </span>

    </footer>

  </main>

</div>
`


/* ======================================================
   IMPERIAL ACCESS SYSTEM
====================================================== */

const accessScreen =
  document.getElementById(
    'accessScreen'
  )

const accessInput =
  document.getElementById(
    'accessInput'
  ) as HTMLInputElement | null

const accessButton =
  document.getElementById(
    'accessButton'
  )

const accessMessage =
  document.getElementById(
    'accessMessage'
  )

const IMPERIAL_KEY =
  'sovereignty'

accessButton?.addEventListener(
  'click',
  () => {

    const value =
      accessInput?.value
        .trim()
        .toLowerCase()

    if (
      value === IMPERIAL_KEY
    ) {

      accessMessage!.textContent =
        'ACCESS GRANTED'

      accessMessage!.classList.add(
        'access-success'
      )

      setTimeout(() => {

        accessScreen?.classList.add(
          'access-hidden'
        )

        createNotification(
          'IMPERIAL ACCESS',
          'Sovereign authentication accepted.'
        )

      }, 1200)

    } else {

      accessMessage!.textContent =
        'ACCESS DENIED'

      accessMessage!.classList.add(
        'access-denied'
      )

    }

  }
)
/* ======================================================
   LOADING SCREEN
====================================================== */

const loadingScreen =
  document.getElementById('loadingScreen')

window.addEventListener('load', () => {

  setTimeout(() => {

    loadingScreen?.classList.add('loading-hidden')

  }, 1800)

})

/* ======================================================
   PARTICLES
====================================================== */

const particles =
  document.getElementById('particles')

if (particles) {

  for (let i = 0; i < 45; i++) {

    const particle =
      document.createElement('span')

    particle.classList.add('particle')

    particle.style.left =
      Math.random() * 100 + '%'

    particle.style.animationDuration =
      12 + Math.random() * 18 + 's'

    particle.style.animationDelay =
      Math.random() * 5 + 's'

    particle.style.opacity =
      String(Math.random() * 0.5)

    particles.appendChild(particle)

  }

}

/* ======================================================
   REVEAL SYSTEM
====================================================== */

const reveals =
  document.querySelectorAll('.reveal')

const revealObserver =
  new IntersectionObserver(
    entries => {

      entries.forEach(entry => {

        if (entry.isIntersecting) {

          entry.target.classList.add(
            'active-reveal'
          )

        }

      })

    },
    {
      threshold: 0.15
    }
  )

reveals.forEach(section => {
  revealObserver.observe(section)
})

/* ======================================================
   NAVIGATION ACTIVE STATE
====================================================== */

const sectionIds = [
  'hero',
  'empire',
  'houses',
  'castle',
  'lineage',
  'archives',
  'registry'
]

const navLinks =
  document.querySelectorAll<HTMLAnchorElement>(
    '.nav-link'
  )

const sections =
  sectionIds
    .map(id => document.getElementById(id))
    .filter(Boolean) as HTMLElement[]

const activateNavigation = () => {

  let currentSection = ''

  sections.forEach(section => {

    const sectionTop =
      section.offsetTop - 220

    const sectionHeight =
      section.offsetHeight

    if (
      window.scrollY >= sectionTop &&
      window.scrollY <
      sectionTop + sectionHeight
    ) {
      currentSection = section.id
    }

  })

  navLinks.forEach(link => {

    link.classList.remove('active')

    const href =
      link.getAttribute('href')

    if (href === '#' + currentSection) {

      link.classList.add('active')

    }

  })

}

window.addEventListener(
  'scroll',
  activateNavigation
)

activateNavigation()

/* ======================================================
   SMOOTH NAVIGATION SYSTEM
====================================================== */

navLinks.forEach(link => {

  link.addEventListener('click', event => {

    event.preventDefault()

    const targetId =
      link
        .getAttribute('href')
        ?.replace('#', '')

    if (!targetId) return

    const targetSection =
      document.getElementById(targetId)

    if (!targetSection) return

    targetSection.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    })

    sidebar?.classList.remove(
      'sidebar-open'
    )

  })

})

/* ======================================================
   MOBILE SIDEBAR
====================================================== */

const mobileToggle =
  document.getElementById('mobileToggle')

const sidebar =
  document.getElementById('sidebar')

mobileToggle?.addEventListener('click', () => {

  sidebar?.classList.toggle(
    'sidebar-open'
  )

})

/* ======================================================
   CURSOR GLOW
====================================================== */

const cursorGlow =
  document.querySelector('.cursor-glow')

window.addEventListener('mousemove', event => {

  if (!(cursorGlow instanceof HTMLElement)) {
    return
  }

  cursorGlow.style.left =
    event.clientX + 'px'

  cursorGlow.style.top =
    event.clientY + 'px'

})

/* ======================================================
   IMPERIAL SCROLL PROGRESS
====================================================== */

const progressBar =
  document.createElement('div')

progressBar.classList.add(
  'scroll-progress'
)

document.body.appendChild(progressBar)

window.addEventListener('scroll', () => {

  const scrollTop =
    window.scrollY

  const documentHeight =
    document.body.scrollHeight -
    window.innerHeight

  const progress =
    (scrollTop / documentHeight) * 100

  progressBar.style.width =
    progress + '%'

})

/* ======================================================
   MODAL SYSTEM
====================================================== */

const modal =
  document.getElementById('imperialModal')

const modalBody =
  document.getElementById('modalBody')

const profileCards =
  document.querySelectorAll('.profile-card')

profileCards.forEach(card => {

  card.addEventListener('click', () => {

    const memberIndex =
      Number(
        card.getAttribute('data-member')
      )

    const member =
      registryData[memberIndex]

    if (!member || !modalBody || !modal) {
      return
    }

    modalBody.innerHTML = `
      <div class="modal-profile">

        <div class="modal-portrait"></div>

        <div class="modal-house">
          ${member.house}
        </div>

        <h2>
          ${member.name}
        </h2>

        <h3>
          ${member.title}
        </h3>

        <p>
          ${member.details}
        </p>

      </div>
    `

    modal.classList.add('modal-open')

  })

})

/* ======================================================
   HOUSE DOSSIER SYSTEM
====================================================== */

const dossierModal =
  document.getElementById(
    'dossierModal'
  )

const dossierContent =
  document.getElementById(
    'dossierContent'
  )

const dossierClose =
  document.getElementById(
    'dossierClose'
  )

const dossierBackdrop =
  document.getElementById(
    'dossierBackdrop'
  )

const houseCards =
  document.querySelectorAll(
    '.house-card'
  )

houseCards.forEach((card, index) => {

  card.addEventListener(
    'click',
    () => {

      const house =
        housesData[index]

      if (
        !house ||
        !dossierContent ||
        !dossierModal
      ) {
        return
      }

      dossierContent.innerHTML = `
        <div class="dossier-header">

          <div class="dossier-symbol">
            ${house.symbol}
          </div>

          <div>

            <h2>
              ${house.title}
            </h2>

            <span>
              ${house.subtitle}
            </span>

          </div>

        </div>

        <div class="dossier-section">

          <h3>
            DESCRIPTION
          </h3>

          <p>
            ${house.description}
          </p>

        </div>

        <div class="dossier-section">

          <h3>
            DOCTRINE
          </h3>

          <p>
            ${house.doctrine}
          </p>

        </div>

        <div class="dossier-section">

          <h3>
            ALLIANCE
          </h3>

          <p>
            ${house.alliance}
          </p>

        </div>

        <div class="dossier-section">

          <h3>
            AUTHORITY
          </h3>

          <p>
            ${house.authority}
          </p>

        </div>

        <div class="dossier-section">

          <h3>
            AESTHETIC
          </h3>

          <p>
            ${house.aesthetic}
          </p>

        </div>
      `

      dossierModal.classList.add(
        'dossier-open'
      )

      createNotification(
        'HOUSE DOSSIER',
        house.title +
        ' archives accessed.'
      )

    }
  )

})

dossierClose?.addEventListener(
  'click',
  () => {

    dossierModal?.classList.remove(
      'dossier-open'
    )

  }
)

dossierBackdrop?.addEventListener(
  'click',
  () => {

    dossierModal?.classList.remove(
      'dossier-open'
    )

  }
)

/* ======================================================
   AUDIO SYSTEM
====================================================== */

const ambientAudio =
  document.getElementById(
    'ambientAudio'
  ) as HTMLAudioElement | null

const enterEmpire =
  document.getElementById(
    'enterEmpire'
  )

let audioInitialized = false

enterEmpire?.addEventListener('click', () => {

  if (
    !ambientAudio ||
    audioInitialized
  ) {
    return
  }

  ambientAudio.volume = 0.08

  ambientAudio.play().catch(() => {
    console.warn(
      'Ambient audio could not autoplay.'
    )
  })

  audioInitialized = true

})

/* ======================================================
   SOUND CONTROL SYSTEM
====================================================== */

const soundToggle =
  document.getElementById(
    'soundToggle'
  )

let soundEnabled = true

soundToggle?.addEventListener(
  'click',
  () => {

    if (!ambientAudio) return

    if (soundEnabled) {

      ambientAudio.pause()

      soundToggle.textContent =
        '🔇'

      createNotification(
        'AUDIO SYSTEM',
        'Imperial soundtrack muted.'
      )

    } else {

      ambientAudio.play()

      soundToggle.textContent =
        '♫'

      createNotification(
        'AUDIO SYSTEM',
        'Imperial soundtrack restored.'
      )

    }

    soundEnabled = !soundEnabled

  }
)

/* ======================================================
   COMMAND CENTER SYSTEM
====================================================== */

const commandTrigger =
  document.getElementById(
    'commandTrigger'
  )

const commandCenter =
  document.getElementById(
    'commandCenter'
  )

const commandClose =
  document.getElementById(
    'commandClose'
  )

const commandBackdrop =
  document.getElementById(
    'commandBackdrop'
  )

const openCommandCenter = () => {

  commandCenter?.classList.add(
    'command-open'
  )

}

const closeCommandCenter = () => {

  commandCenter?.classList.remove(
    'command-open'
  )

}

commandTrigger?.addEventListener(
  'click',
  openCommandCenter
)

commandClose?.addEventListener(
  'click',
  closeCommandCenter
)

commandBackdrop?.addEventListener(
  'click',
  closeCommandCenter
)

/* ======================================================
   COMMAND CARD NAVIGATION
====================================================== */

const commandCards =
  document.querySelectorAll(
    '.command-card'
  )

commandCards.forEach(card => {

  card.addEventListener(
    'click',
    () => {

      const target =
        card.getAttribute(
          'data-target'
        )

      if (!target) return

      const section =
        document.getElementById(
          target
        )

      if (!section) return

      section.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      })

      closeCommandCenter()

      createNotification(
        'COMMAND EXECUTED',
        'Redirecting to ' +
        target.toUpperCase()
      )

    }
  )

})

/* ======================================================
   IMPERIAL KEYBOARD SYSTEM
====================================================== */

window.addEventListener('keydown', event => {

  if (event.key.toLowerCase() === 'm') {

    sidebar?.classList.toggle(
      'sidebar-open'
    )

  }

if (event.key.toLowerCase() === 'k') {

  commandCenter?.classList.toggle(
    'command-open'
  )

}

  if (event.key === 'Escape') {

    modal?.classList.remove(
      'modal-open'
    )

  }

})

/* ======================================================
   IMPERIAL NOTIFICATION SYSTEM
====================================================== */

const notificationContainer =
  document.createElement('div')

notificationContainer.classList.add(
  'notification-container'
)

document.body.appendChild(
  notificationContainer
)

const createNotification = (
  title: string,
  text: string
) => {

  const notification =
    document.createElement('div')

  notification.classList.add(
    'imperial-notification'
  )

  notification.innerHTML = `
    <div class="notification-title">
      ${title}
    </div>

    <div class="notification-text">
      ${text}
    </div>
  `

  notificationContainer.appendChild(
    notification
  )

  setTimeout(() => {

    notification.classList.add('hide')

    setTimeout(() => {

      notification.remove()

    }, 600)

  }, 4000)

}

/* ======================================================
   IMPERIAL STARTUP NOTIFICATION
====================================================== */

window.addEventListener('load', () => {

  setTimeout(() => {

    createNotification(
      'IMPERIAL NETWORK',
      'Welcome to The Sovereignty.'
    )

  }, 2400)

})

/* ======================================================
   COMMAND CENTER NOTIFICATION
====================================================== */

commandTrigger?.addEventListener(
  'click',
  () => {

    createNotification(
      'COMMAND SYSTEM',
      'Imperial Command Center activated.'
    )

  }
)

/* ======================================================
   ENTER EMPIRE NOTIFICATION
====================================================== */

enterEmpire?.addEventListener(
  'click',
  () => {

    createNotification(
      'SOVEREIGN ACCESS',
      'Imperial atmosphere initialized.'
    )

  }
)

/* ======================================================
   IMPERIAL TERMINAL SYSTEM
====================================================== */

const terminalInput =
  document.getElementById(
    'terminalInput'
  ) as HTMLInputElement | null

const terminalBody =
  document.getElementById(
    'terminalBody'
  )

const terminalResponses: Record<
  string,
  string
> = {

  help:
    'AVAILABLE COMMANDS: houses, empire, lineage, archives, sovereignty, access, protocol, crown',

  houses:
    'THE FOUR GREAT HOUSES GOVERN THE IMPERIAL ORDER.',

  empire:
    'THE SOVEREIGNTY OPERATES UNDER A CONSTITUTIONAL IMPERIAL SYSTEM.',

  lineage:
    'ROYAL SUCCESSION REMAINS PROTECTED UNDER IMPERIAL DOCTRINE.',

  archives:
    'ACCESSING IMPERIAL ARCHIVES... ACCESS GRANTED.',

  sovereignty:
    'LONG LIVE THE SOVEREIGNTY.',

  access:
    'SOVEREIGN ACCESS VERIFIED.',

  protocol:
    'IMPERIAL PROTOCOL V1 ACTIVE.',

  crown:
    'THE CROWN RECOGNIZES YOUR LOYALTY.'
}

terminalInput?.addEventListener(
  'keydown',
  event => {

    if (event.key !== 'Enter') {
      return
    }

    const value =
      terminalInput.value.trim()

if (
  value.toLowerCase() ===
  'override'
) {

  document.body.classList.add(
    'classified-mode'
  )

  createNotification(
    'CLASSIFIED ACCESS',
    'Imperial override accepted.'
  )

}

    if (!value || !terminalBody) {
      return
    }

    const userLine =
      document.createElement('div')

    userLine.classList.add(
      'terminal-line'
    )

    userLine.innerHTML =
      '<span style="color:#bfa36f;">sovereign@empire:~$</span> ' +
      value

    terminalBody.appendChild(
      userLine
    )

    const responseLine =
      document.createElement('div')

    responseLine.classList.add(
      'terminal-line'
    )

    const responseText =
  terminalResponses[
    value.toLowerCase()
  ] ||
  'UNKNOWN IMPERIAL COMMAND.'

let responseIndex = 0

const typing =
  setInterval(() => {

    responseLine.textContent +=
      responseText.charAt(
        responseIndex
      )

    responseIndex++

    terminalBody.scrollTop =
      terminalBody.scrollHeight

    if (
      responseIndex >=
      responseText.length
    ) {

      clearInterval(typing)

    }

  }, 18)
    terminalBody.appendChild(
      responseLine
    )

    terminalBody.scrollTop =
      terminalBody.scrollHeight

    terminalInput.value = ''

  }
)

/* ======================================================
   LIVE IMPERIAL CLOCK
====================================================== */

const liveClock =
  document.getElementById(
    'liveClock'
  )

const updateClock = () => {

  if (!liveClock) return

  const now = new Date()

  const time =
    now.toLocaleTimeString()

  liveClock.textContent =
    time

}

updateClock()

setInterval(
  updateClock,
  1000
)

/* ======================================================
   IMPERIAL BOOT SEQUENCE
====================================================== */

const bootLog =
  document.getElementById(
    'bootLog'
  )

const bootMessages = [

  'INITIALIZING IMPERIAL NETWORK...',

  'VERIFYING SOVEREIGN ACCESS...',

  'LOADING GREAT HOUSES...',

  'RESTORING IMPERIAL ARCHIVES...',

  'ACTIVATING IMPERIAL TERMINAL...',

  'WELCOME, YOUR MAJESTY.'

]

let bootIndex = 0

const typeBootMessage = () => {

  if (
    !bootLog ||
    bootIndex >= bootMessages.length
  ) {
    return
  }

  const line =
    document.createElement('div')

  line.classList.add(
    'boot-line'
  )

  bootLog.appendChild(line)

  const message =
    bootMessages[bootIndex]

  let charIndex = 0

  const typing =
    setInterval(() => {

      line.textContent +=
        message.charAt(charIndex)

      charIndex++

      if (
        charIndex >= message.length
      ) {

        clearInterval(typing)

        bootIndex++

        setTimeout(
          typeBootMessage,
          300
        )

      }

    }, 28)

}

window.addEventListener(
  'load',
  () => {

    setTimeout(() => {

      typeBootMessage()

    }, 400)

  }
)

