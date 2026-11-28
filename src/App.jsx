import { useEffect, useMemo, useState } from 'react'
import './App.css'

const starterPosts = [
  {
    id: 'slow-mornings',
    title: 'The quiet art of making a slower morning',
    excerpt: 'A gentler start is not a luxury. It is a small, daily way of finding your way back to yourself. I used to think a good morning had to be optimized. Now I make coffee slowly, open the window, and let the light arrive before I decide what the day should become.',
    author: 'Maya Chen',
    date: 'May 18, 2025',
    image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=85',
    avatar: 'MC',
    paragraphs: [
      'Before the first notification, before the day begins making its requests, there is a small pocket of time that belongs only to you. It does not need to be productive to be worthwhile.',
      'I used to think a good morning had to be optimized. Now I make coffee slowly, open the window, and let the light arrive before I decide what the day should become.',
      'A slower morning is less a routine than a reminder: you are allowed to meet your life at your own pace.'
    ],
  },
  {
    id: 'creative-rhythm',
    title: 'Finding your creative rhythm (and keeping it)',
    excerpt: 'Forget the perfect routine. These small shifts can help make room for the work you want to do. Creative work rarely arrives on command; more often, it appears when we make a little room for it and return often enough to recognize it.',
    author: 'Theo Williams',
    date: 'May 16, 2025',
    image: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=900&q=85',
    avatar: 'TW',
    paragraphs: [
      'Creative work rarely arrives on command. More often, it appears when we make a little room for it and return often enough to recognize it.',
      'Try setting a modest appointment with your idea. Twenty minutes, a blank page, and permission to make something unfinished can be a powerful beginning.',
      'A rhythm is not a streak you have to protect. It is a practice you can always come back to.'
    ],
  },
  {
    id: 'city-walks',
    title: 'A local’s guide to getting wonderfully lost',
    excerpt: 'Take the long way home. The best parts of a city are often hiding between the landmarks. Choose a direction, follow the light, and leave the afternoon open.',
    author: 'Sofia Alvarez',
    date: 'May 12, 2025',
    image: 'https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=900&q=85',
    avatar: 'SA',
    paragraphs: [
      'The first thing I do in a new city is put my map away. Not forever—just long enough to notice the corner bakery and the old tree leaning over the street.',
      'Choose a direction, follow the light, and leave the afternoon open. A neighborhood will tell you what it is if you give it time.',
      'The little discoveries are the ones that stay: a song from an open window, a tiny bookshop, a bench with a view you did not plan.'
    ],
  },
  {
    id: 'digital-garden',
    title: 'Your digital life deserves a little tending',
    excerpt: 'A calmer relationship with technology starts with a few thoughtful boundaries, not a dramatic reset. Keep the tools that help you do what matters, and move the rest somewhere less insistent.',
    author: 'Jordan Lee',
    date: 'May 10, 2025',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=85',
    avatar: 'JL',
    paragraphs: [
      'Our devices are full of things we meant to read, people we meant to call, and apps we opened without remembering why. A little tending can make the space feel like ours again.',
      'Start with one screen. Keep the tools that help you do what matters, and move the rest somewhere less insistent.',
      'The goal is not to be offline. It is to make the time you spend online feel more intentional.'
    ],
  },
  {
    id: 'good-food',
    title: 'A table for the people you love',
    excerpt: 'An easy, generous dinner that turns an ordinary weeknight into a reason to gather. Put something warm in the middle, add a bright salad, and let everyone make their own plate.',
    author: 'Nina Patel',
    date: 'May 7, 2025',
    image: 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=85',
    avatar: 'NP',
    paragraphs: [
      'The best dinners I remember were never the most complicated. They were the ones where somebody brought a second bottle and nobody rushed to clear the table.',
      'Put something warm in the middle, add a bright salad, and let everyone make their own plate. If you have bread, you have a plan.',
      'A meal does not have to be an occasion to feel like one.'
    ],
  },
]

function Icon({ name, size = 18 }) {
  const paths = {
    search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></>,
    menu: <><path d="M4 7h16M4 12h16M4 17h16" /></>,
    close: <><path d="m6 6 12 12M18 6 6 18" /></>,
    arrow: <><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></>,
  }
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{paths[name]}</svg>
}

function readStorage(key, fallback) {
  const value = localStorage.getItem(key)
  return value ? JSON.parse(value) : fallback
}

function App() {
  const [posts, setPosts] = useState(() => readStorage('postboard-posts', starterPosts))
  const [user, setUser] = useState(() => readStorage('postboard-user', null))
  const [query, setQuery] = useState('')
  const [selectedPost, setSelectedPost] = useState(null)
  const [modal, setModal] = useState('')
  const [authMode, setAuthMode] = useState('login')
  const [mobileMenu, setMobileMenu] = useState(false)
  const [writingAfterAuth, setWritingAfterAuth] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => localStorage.setItem('postboard-posts', JSON.stringify(posts)), [posts])
  useEffect(() => {
    if (user) localStorage.setItem('postboard-user', JSON.stringify(user))
    else localStorage.removeItem('postboard-user')
  }, [user])

  const visiblePosts = useMemo(() => {
    const searchTerm = query.trim().toLowerCase()
    if (!searchTerm) return posts
    return posts.filter((post) => `${post.title} ${post.excerpt} ${post.author}`.toLowerCase().includes(searchTerm))
  }, [posts, query])

  function showAuth(mode) {
    setAuthMode(mode)
    setWritingAfterAuth(false)
    setModal('auth')
    setMobileMenu(false)
  }

  function startWriting() {
    setMenuOpen(false)
    if (!user) {
      setAuthMode('login')
      setWritingAfterAuth(true)
      setModal('auth')
      return
    }
    setModal('write')
  }

  function handleAuthSubmit(event) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const email = String(form.get('email')).trim()
    const enteredName = String(form.get('name') || '').trim()
    setUser({
      name: enteredName || email.split('@')[0],
      email,
    })
    setModal(writingAfterAuth ? 'write' : '')
    setWritingAfterAuth(false)
  }

  function handlePostSubmit(event) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const title = String(form.get('title')).trim()
    const excerpt = String(form.get('excerpt')).trim()
    const body = String(form.get('body')).trim()
    const image = String(form.get('image')).trim()
    const post = {
      id: `post-${Date.now()}`,
      title,
      excerpt,
      image: image || 'https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=900&q=85',
      author: user?.name || 'You',
      date: new Intl.DateTimeFormat('en', { month: 'short', day: 'numeric', year: 'numeric' }).format(new Date()),
      avatar: user?.name?.split(' ').map((part) => part[0]).join('').slice(0, 2).toUpperCase() || 'YO',
      paragraphs: [body || excerpt],
    }
    setPosts((current) => [post, ...current])
    setQuery('')
    setModal('')
    setSelectedPost(post)
  }

  return (
    <div className="app-shell">
      <header className="site-header">
        <a className="brand" href="#home" aria-label="Postboard home" onClick={() => { setQuery(''); setMobileMenu(false) }}>
          <span className="brand-icon">P</span>
          <span>Postboard</span>
        </a>
        <label className="search-box">
          <button type="button" aria-label="Search stories"><Icon name="search" /></button>
          <input aria-label="Search posts" placeholder="Search a post" value={query} onChange={(event) => setQuery(event.target.value)} />
        </label>
        <nav className={`header-nav ${mobileMenu ? 'is-open' : ''}`} aria-label="Account navigation">
          {user ? (
            <>
              <button type="button" className="nav-action write-action" onClick={startWriting}>Write</button>
              <div className="account-menu-wrap">
                <button type="button" className="account-button" onClick={() => setMenuOpen((open) => !open)} aria-expanded={menuOpen}>
                  <span className="user-avatar">{user.name.slice(0, 2).toUpperCase()}</span>
                  <span>{user.name}</span>
                  <Icon name="menu" size={16} />
                </button>
                {menuOpen && <div className="account-dropdown">
                  <span className="dropdown-label">SIGNED IN AS</span>
                  <b>{user.email}</b>
                  <button type="button" onClick={() => { setMenuOpen(false); setUser(null) }}>Sign out</button>
                </div>}
              </div>
            </>
          ) : (
            <>
              <button type="button" className="nav-action" onClick={() => showAuth('login')}>Login</button>
              <button type="button" className="register-action" onClick={() => showAuth('register')}>Register</button>
            </>
          )}
        </nav>
        <button className="mobile-menu-button" type="button" onClick={() => setMobileMenu((open) => !open)} aria-label="Toggle menu">
          <Icon name={mobileMenu ? 'close' : 'menu'} />
        </button>
      </header>

      <main className="posts-page" id="home">
        <div className="feed-heading">
          <div>
            <p className="feed-kicker">A COMMUNITY OF READERS AND WRITERS</p>
            <h1>Explore the latest posts</h1>
          </div>
          <span className="post-count">{visiblePosts.length} {visiblePosts.length === 1 ? 'post' : 'posts'}</span>
        </div>
        {visiblePosts.length > 0 ? (
          <div className="post-list">
            {visiblePosts.map((post) => (
              <article className="post-row" key={post.id}>
                <button className="post-image" type="button" onClick={() => setSelectedPost(post)} aria-label={`Read ${post.title}`}>
                  <img src={post.image} alt="" />
                </button>
                <div className="post-content">
                  <button type="button" className="post-title-button" onClick={() => setSelectedPost(post)}>
                    <h2>{post.title}</h2>
                  </button>
                  <div className="post-meta">
                    <span className="post-author"><span className="user-avatar">{post.avatar}</span>@{post.author.toLowerCase().replace(/\s+/g, '')}</span>
                    <time>{post.date}</time>
                  </div>
                  <p className="post-excerpt">{post.excerpt.slice(0, 205)}{post.excerpt.length > 205 ? '…' : ''} <button type="button" onClick={() => setSelectedPost(post)}>Read more</button></p>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <h2>No posts available</h2>
            <p>Try another search, or be the first to write something.</p>
            <button type="button" onClick={startWriting}>Write a post <Icon name="arrow" size={16} /></button>
          </div>
        )}
      </main>

      <footer className="site-footer">
        <a className="brand footer-brand" href="#home"><span className="brand-icon">P</span><span>Postboard</span></a>
        <p>Stories are better when they are shared.</p>
        <span>© 2025 POSTBOARD</span>
      </footer>

      {selectedPost && (
        <div className="overlay" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setSelectedPost(null) }}>
          <article className="article-dialog" role="dialog" aria-modal="true" aria-labelledby="article-title">
            <button type="button" className="dialog-close" onClick={() => setSelectedPost(null)} aria-label="Close article"><Icon name="close" /></button>
            <img className="dialog-cover" src={selectedPost.image} alt="" />
            <div className="dialog-copy">
              <div className="post-meta"><span className="post-author"><span className="user-avatar">{selectedPost.avatar}</span>@{selectedPost.author.toLowerCase().replace(/\s+/g, '')}</span><time>{selectedPost.date}</time></div>
              <h2 id="article-title">{selectedPost.title}</h2>
              <p className="dialog-deck">{selectedPost.excerpt}</p>
              <div className="article-body">{selectedPost.paragraphs.map((paragraph, index) => <p key={`${selectedPost.id}-${index}`}>{paragraph}</p>)}</div>
            </div>
          </article>
        </div>
      )}

      {modal && (
        <div className="overlay" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) { setModal(''); setWritingAfterAuth(false) } }}>
          <section className="form-dialog" role="dialog" aria-modal="true" aria-labelledby="form-title">
            <button type="button" className="dialog-close" onClick={() => { setModal(''); setWritingAfterAuth(false) }} aria-label="Close"><Icon name="close" /></button>
            {modal === 'auth' ? (
              <>
                <span className="form-brand">P</span>
                <p className="form-kicker">{authMode === 'register' ? 'CREATE YOUR ACCOUNT' : 'WELCOME BACK'}</p>
                <h2 id="form-title">{writingAfterAuth ? 'Join the conversation.' : authMode === 'register' ? 'Start sharing stories.' : 'Login to Postboard.'}</h2>
                <p className="form-description">Read, write, and keep up with ideas from the community.</p>
                <form className="stacked-form" onSubmit={handleAuthSubmit}>
                  {authMode === 'register' && <label>Your name<input name="name" placeholder="How should we call you?" required /></label>}
                  <label>Email address<input name="email" type="email" placeholder="you@example.com" required /></label>
                  <button type="submit" className="primary-button">{authMode === 'register' ? 'Create account' : 'Continue with email'} <Icon name="arrow" size={16} /></button>
                </form>
                <p className="auth-switch">{authMode === 'register' ? 'Already a member?' : 'New here?'} <button type="button" onClick={() => setAuthMode(authMode === 'register' ? 'login' : 'register')}>{authMode === 'register' ? 'Login' : 'Register'}</button></p>
              </>
            ) : (
              <>
                <span className="form-brand">P</span>
                <p className="form-kicker">SHARE AN IDEA</p>
                <h2 id="form-title">Write a new post</h2>
                <p className="form-description">Put your thoughts into words and share them with the community.</p>
                <form className="stacked-form" onSubmit={handlePostSubmit}>
                  <label>Post title<input name="title" placeholder="Give your post a title" required maxLength="100" /></label>
                  <label>Short description<textarea name="excerpt" placeholder="What is your post about?" required rows="3" maxLength="260" /></label>
                  <label>Cover image URL<input name="image" type="url" placeholder="https://…" /></label>
                  <label>Post body<textarea name="body" placeholder="Start writing here…" rows="5" /></label>
                  <button type="submit" className="primary-button">Publish post <Icon name="arrow" size={16} /></button>
                </form>
              </>
            )}
          </section>
        </div>
      )}
    </div>
  )
}

export default App
