import { useEffect, useState } from 'react'
import argMysteryGameScreenshot from './assets/arg-mystery-game.png'
import fruitDashScreenshot from './assets/fruit-dash.png'
import './App.css'

const navigation = [
  { label: 'About', href: '#about' },
  { label: 'Research', href: '#research' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
]

const projects = [
  {
    number: '01',
    category: 'AI / WEB APPLICATION',
    title: 'AI Audio Analysis Web App',
    description:
      '音声URLから文字起こしを行い、LLMによる要約・分析・重要ポイントの抽出までを行うWebアプリケーション。',
    technologies: ['Python', 'Flask', 'Whisper', 'OpenAI API', 'FFmpeg'],
    role: '担当範囲：アプリ開発全般｜開発環境：Ubuntu',
    detail: '学内APIを使用しているため、公開不可。音声認識から分析までをひとつのWebアプリケーションにまとめています。ご了承ください。',
    visual: 'audio',
  },
  {
    number: '02',
    category: 'GAME / UNITY',
    title: 'FRUIT DASH',
    description:
      '果物に対応する方向キーで切る、横スクロール型の2Dアクションゲーム。',
    technologies: ['Unity', 'C#'],
    role: 'プレイヤーの自動走行・ジャンプ・ライフ制を実装中',
    detail: 'ゲームの基本となる走行、ジャンプ、ライフ制を開発しています。',
    visual: 'fruit',
    url: 'https://play.unity.com/en/games/4a1901eb-4e58-4f66-987f-d22918e1dbcd/fruitdash',
  },
  {
    number: '03',
    category: 'INTERACTIVE / WEB',
    title: 'ARG Mystery Game',
    description:
      'プレイヤーがハッカーとなり、サイバー攻撃を仕掛けた犯人を特定するARG形式の謎解きWebゲーム。',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    role: 'AIハッカソン｜個人制作・制限時間3時間',
    detail: '短い制作時間の中で、犯人特定を軸にしたARG形式の企画・制作を行いました。',
    visual: 'arg',
    url: 'https://ai-arg-app.onrender.com/',
    launchLabel: 'OPEN GAME',
  },
  {
    number: '04',
    category: 'TRAVEL / WEB',
    title: 'Travel Support Application',
    description:
      '出発駅と予算を入力すると、予算内で到達できる駅と周辺スポットを提案するアプリケーション。',
    technologies: ['Web', 'API'],
    role: 'ナビタイムジャパンのインターンシップで制作',
    detail: '出発駅と予算をもとに、行き先と周辺スポットを提案する体験を制作しました。',
    visual: 'travel',
  },
  {
    number: '05',
    category: 'WEB / TEAM PROJECT',
    title: 'Bulletin Board Application',
    description: '4人チームで開発した掲示板アプリケーション。',
    technologies: ['授業使用技術（詳細未記載）'],
    role: '担当：ユーザー認証機能',
    detail: 'チーム内でユーザー認証機能を担当しました。',
    visual: 'board',
  },
  {
    number: '06',
    category: 'WEB / TEAM PROJECT',
    title: 'King Game Application',
    description: '2人チームで開発した王様ゲームアプリケーション。',
    technologies: ['React', 'JavaScript'],
    role: '担当範囲：詳細未記載',
    detail: '2人チームでのアプリケーション開発に取り組みました。',
    visual: 'king',
  },
]

const skillGroups = [
  { label: 'Programming', items: ['Python', 'Java', 'JavaScript', 'C#'] },
  { label: 'Frontend', items: ['HTML', 'CSS', 'React'] },
  { label: 'Backend', items: ['Flask', 'Django'] },
  { label: 'Database', items: ['MySQL', 'MongoDB', 'SQL'] },
  {
    label: 'AI / Machine Learning',
    items: ['Whisper', 'LLM', 'OpenAI API', 'Deep Learning', 'Reinforcement Learning'],
  },
  { label: 'Tools', items: ['Git', 'GitHub', 'Unity', 'Ubuntu'] },
]

const contactLinks = {
  githubUrl: 'https://github.com/1F10240126',
  emailAddress: 's1F102401269@toyo.jp',
}

function ArrowIcon({ diagonal = false }) {
  return (
    <svg
      aria-hidden="true"
      className="arrow-icon"
      viewBox="0 0 20 20"
      fill="none"
    >
      {diagonal ? (
        <path d="M5 15 15 5M6 5h9v9" />
      ) : (
        <path d="M3.5 10h12m-5-5 5 5-5 5" />
      )}
    </svg>
  )
}

function SectionHeading({ index, eyebrow, title, description }) {
  return (
    <div className="section-heading reveal">
      <div className="section-heading-meta">
        <span className="section-index">{index}</span>
        <span className="eyebrow">{eyebrow}</span>
      </div>
      <div className="section-heading-copy">
        <h2>{title}</h2>
        {description && <p>{description}</p>}
      </div>
    </div>
  )
}

function ProjectVisual({ type, number }) {
  return (
    <div
      className={`project-visual project-visual--${type}`}
      aria-hidden={type !== 'arg'}
    >
      <span className="visual-index">PROJECT / {number}</span>
      {type === 'audio' && (
        <div className="waveform">
          {[18, 30, 48, 25, 68, 42, 78, 35, 57, 82, 44, 66, 29, 52, 74, 37, 61, 26, 47, 70, 32, 54, 22, 43, 62, 33, 50, 20, 40, 58, 28, 46, 18].map(
            (height, index) => (
              <i key={index} style={{ '--bar-height': `${height}%` }} />
            ),
          )}
        </div>
      )}
      {type === 'fruit' && (
        <img className="fruit-screenshot" src={fruitDashScreenshot} alt="" />
      )}
      {type === 'arg' && (
        <img
          className="arg-screenshot"
          src={argMysteryGameScreenshot}
          alt="ARG Mystery Gameの事件調査画面"
        />
      )}
      {type === 'travel' && (
        <div className="map-scene">
          <span className="map-route map-route--one" />
          <span className="map-route map-route--two" />
          <span className="map-pin map-pin--start">A</span>
          <span className="map-pin map-pin--end">B</span>
          <span className="map-ring" />
        </div>
      )}
      {type === 'board' && (
        <div className="board-scene">
          <span className="board-line board-line--one" />
          <span className="board-line board-line--two" />
          <span className="board-line board-line--three" />
          <span className="board-avatar">Y</span>
          <span className="board-dot" />
        </div>
      )}
      {type === 'king' && (
        <div className="king-scene">
          <span className="king-card king-card--back">?</span>
          <span className="king-card king-card--front">K</span>
          <span className="king-spark">✳</span>
        </div>
      )}
    </div>
  )
}

function ProjectCard({ project }) {
  return (
    <article className="project-card reveal">
      {project.url ? (
        <a
          className="project-preview-link"
          href={project.url}
          target="_blank"
          rel="noreferrer"
          aria-label={`${project.title}を開く（新しいタブ）`}
        >
          <ProjectVisual type={project.visual} number={project.number} />
          <span className="project-launch">{project.launchLabel || 'PLAY GAME'} <ArrowIcon diagonal /></span>
        </a>
      ) : (
        <ProjectVisual type={project.visual} number={project.number} />
      )}
      <div className="project-card-content">
        <div className="project-card-topline">
          <span className="project-category">{project.category}</span>
          <span className="project-number">{project.number}</span>
        </div>
        <h3>{project.title}</h3>
        <p className="project-description">{project.description}</p>
        <div className="project-meta">
          <div>
            <span className="meta-label">TECHNOLOGIES</span>
            <ul className="tag-list">
              {project.technologies.map((technology) => (
                <li key={technology}>{technology}</li>
              ))}
            </ul>
          </div>
          <div className="project-role">
            <span className="meta-label">ROLE / SCOPE</span>
            <p>{project.role}</p>
          </div>
          <div className="project-detail">
            <span className="meta-label">FOCUS</span>
            <p>{project.detail}</p>
          </div>
        </div>
      </div>
    </article>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const revealElements = document.querySelectorAll('.reveal')
    const observer = new IntersectionObserver(
      (entries, currentObserver) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            currentObserver.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12 },
    )

    revealElements.forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [])

  const closeMenu = () => setMenuOpen(false)

  return (
    <>
      <header className="site-header">
        <a className="wordmark" href="#home" onClick={closeMenu} aria-label="Yuna Kaneko, home">
          <span className="wordmark-mark">YK</span>
          <span>YUNA KANEKO</span>
        </a>
        <button
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'メニューを閉じる' : 'メニューを開く'}
          className={`menu-toggle${menuOpen ? ' is-open' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          type="button"
        >
          <span />
          <span />
        </button>
        <nav className={`site-nav${menuOpen ? ' is-open' : ''}`} aria-label="メインナビゲーション">
          {navigation.map((item, index) => (
            <a key={item.href} href={item.href} onClick={closeMenu}>
              <span className="nav-number">0{index + 1}</span>
              {item.label}
            </a>
          ))}
          <a className="nav-contact" href="#contact" onClick={closeMenu}>
            Let&apos;s talk <ArrowIcon diagonal />
          </a>
        </nav>
      </header>

      <main>
        <section className="hero-section" id="home">
          <div className="hero-grid" aria-hidden="true" />
          <div className="hero-glow hero-glow--left" aria-hidden="true" />
          <div className="hero-glow hero-glow--right" aria-hidden="true" />
          <div className="hero-content">
            <div className="hero-kicker">
              <span className="status-dot" />
              <span>ENGINEERING PORTFOLIO</span>
              <span className="hero-year">2026 — PRESENT</span>
            </div>
            <h1>
              YUNA
              <br />
              <span>KANEKO</span>
            </h1>
            <div className="hero-bottom">
              <div className="hero-statement">
                <p className="hero-label">CREATING NEW EXPERIENCES</p>
                <p className="hero-title">with Technology.</p>
              </div>
              <div className="hero-intro">
                <p>
                  AIとソフトウェア技術を活用し、
                  <br className="desktop-break" />
                  一人ひとりのユーザーに新しい体験を届けることを目指しています。
                </p>
                <a className="text-link" href="#about">
                  Discover my work <ArrowIcon />
                </a>
              </div>
            </div>
            <div className="hero-disciplines">
              <span>AI</span><i />
              <span>SOFTWARE DEVELOPMENT</span><i />
              <span>UX</span><i />
              <span>ENTERTAINMENT</span>
            </div>
          </div>
          <div className="hero-orbit" aria-hidden="true">
            <div className="orbit-ring orbit-ring--outer" />
            <div className="orbit-ring orbit-ring--middle" />
            <div className="orbit-ring orbit-ring--inner" />
            <span className="orbit-core" />
            <span className="orbit-label orbit-label--top">HUMAN × TECHNOLOGY</span>
            <span className="orbit-label orbit-label--bottom">DESIGNING THE NEXT</span>
            <span className="orbit-cross orbit-cross--one">+</span>
            <span className="orbit-cross orbit-cross--two">+</span>
          </div>
          <a className="scroll-cue" href="#about">
            <span>SCROLL TO EXPLORE</span>
            <i />
          </a>
          <span className="hero-side-note">INDEPENDENT THINKING / INTENTIONAL MAKING</span>
        </section>

        <section className="about-section section-shell" id="about">
          <SectionHeading
            index="01"
            eyebrow="A LITTLE ABOUT ME"
            title={<>Technology with<br />people in mind.</>}
            description="技術を、誰かの体験につなげる。"
          />
          <div className="about-content reveal">
            <div className="about-lead">
              <span className="about-mark">Y<span>K</span></span>
              <p>
                情報系を専攻し、コンピュータソフトウェアとユーザーエクスペリエンスを学んでいます。
                AIやWeb、ゲームづくりに取り組みながら、技術の先にある「使う人の体験」を考えています。
              </p>
            </div>
            <div className="about-details">
              <div>
                <span className="meta-label">CURRENTLY</span>
                <p>情報系学部に所属する大学生</p>
                <p>コンピュータソフトウェア・ユーザーエクスペリエンスを専攻</p>
              </div>
              <div>
                <span className="meta-label">EXPLORING</span>
                <p>AI / LLM / Web Application / Game Development</p>
                <p>Python・Java・JavaScript などを学習</p>
              </div>
              <div>
                <span className="meta-label">MY APPROACH</span>
                <p>技術だけでなく、使いやすく価値ある体験を大切にしています。</p>
              </div>
            </div>
          </div>
        </section>

        <section className="research-section section-shell" id="research">
          <SectionHeading
            index="02"
            eyebrow="RESEARCH / IN PROGRESS"
            title={<>Making the<br />unseen, understood.</>}
            description="音だけでは見えにくい演出を、届く情報に。"
          />
          <div className="research-card reveal">
            <div className="research-card-header">
              <span className="research-status"><i /> ONGOING RESEARCH</span>
              <span className="research-code">R&amp;D — 001</span>
            </div>
            <div className="research-main">
              <div className="research-title-block">
                <span className="meta-label">RESEARCH THEME</span>
                <h3>AIを活用した<br />聴覚障害者向け<br />エンターテインメント情報支援</h3>
              </div>
              <div className="research-copy">
                <p>
                  Whisperによる音声認識とLLMによる音声・映像情報の分析を活用し、
                  効果音・BGM・キャラクターの発声などの情報を抽出。
                  既存の字幕だけでは伝わりにくい演出や感情を補う方法を研究しています。
                </p>
                <p>
                  アニメ独特の「間」やシュールさを、字幕でどう補足できるかも検討中です。
                  現在も研究を継続し、字幕補足を行うアプリケーションを試作しています。
                </p>
              </div>
            </div>
            <div className="research-flow" aria-label="研究の流れ">
              <div><span>01</span><b>音声認識</b><small>WHISPER</small></div>
              <i />
              <div><span>02</span><b>情報分析</b><small>LLM × AUDIO / VIDEO</small></div>
              <i />
              <div><span>03</span><b>字幕補足</b><small>CONTEXT &amp; EMOTION</small></div>
            </div>
          </div>
        </section>

        <section className="projects-section section-shell" id="projects">
          <SectionHeading
            index="03"
            eyebrow="SELECTED PROJECTS"
            title={<>Built with curiosity.<br />Shaped by purpose.</>}
            description="AIからゲームまで、学びながら形にしてきたプロジェクト。"
          />
          <div className="projects-grid">
            {projects.map((project) => (
              <ProjectCard key={project.number} project={project} />
            ))}
          </div>
          <p className="projects-note reveal">
            <span>NOTE</span>
            掲載内容は現在確認できている情報に基づいています。開発中のプロジェクトを含みます。
          </p>
        </section>

        <section className="skills-section section-shell" id="skills">
          <SectionHeading
            index="04"
            eyebrow="TOOLS & TECHNOLOGIES"
            title={<>A growing<br />toolkit.</>}
            description="学んでいる技術と、制作に使っているツール。"
          />
          <div className="skills-list">
            {skillGroups.map((group, index) => (
              <div className="skill-row reveal" key={group.label}>
                <span className="skill-index">0{index + 1}</span>
                <h3>{group.label}</h3>
                <ul>
                  {group.items.map((skill) => <li key={skill}>{skill}</li>)}
                </ul>
              </div>
            ))}
          </div>
          <p className="skills-note reveal">技術の習熟度を数値化せず、現在扱っている領域を掲載しています。</p>
        </section>

        <section className="contact-section section-shell" id="contact">
          <div className="contact-topline reveal">
            <span className="section-index">05</span>
            <span className="eyebrow">CONTACT</span>
          </div>
          <div className="contact-content reveal">
            <div>
              <p className="contact-kicker">HAVE A PROJECT IN MIND?</p>
              <h2>Let&apos;s make<br /><span>something matter.</span></h2>
              <p className="contact-copy">
                AIとソフトウェアで、新しい体験をつくることに興味があります。
                お気軽にご連絡ください。
              </p>
            </div>
            <div className="contact-links">
              <a
                className={`contact-link${contactLinks.githubUrl ? '' : ' contact-link--inactive'}`}
                href={contactLinks.githubUrl || undefined}
                aria-disabled={!contactLinks.githubUrl}
                rel={contactLinks.githubUrl ? 'noreferrer' : undefined}
                target={contactLinks.githubUrl ? '_blank' : undefined}
              >
                <span><small>GITHUB</small>GitHub</span>
                <span className="contact-link-action">
                  {contactLinks.githubUrl ? 'OPEN PROFILE' : 'URL未設定'} <ArrowIcon diagonal />
                </span>
              </a>
              <div className="contact-link contact-link--static">
                <span><small>EMAIL</small>{contactLinks.emailAddress}</span>
              </div>
              <p>GitHubの公開先は、準備ができ次第ここに設定します。</p>
            </div>
          </div>
          <div className="contact-orb" aria-hidden="true"><span /></div>
        </section>
      </main>

      <footer className="site-footer">
        <a className="wordmark footer-wordmark" href="#home">
          <span className="wordmark-mark">YK</span>
          <span>YUNA KANEKO</span>
        </a>
        <span>ENGINEERING PORTFOLIO</span>
        <a href="#home" className="back-to-top">BACK TO TOP <ArrowIcon diagonal /></a>
        <span className="copyright">© 2026 YUNA KANEKO</span>
      </footer>
    </>
  )
}

export default App
