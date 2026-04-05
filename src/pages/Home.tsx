import { useState } from 'react'
import '../css/Home.css'
const GENRES = ['전체', '로맨스', '무협', '공포', 'SF', '판타지', '현대', 'BL']

const FEATURED = {
    title: '고요한 저택의 밤',
    genre: '공포·미스터리',
    views: '12.4k',
    likes: '2.1k',
    emoji: '🌙',
}

const SCENARIOS = [
    { id: 1, title: '벚꽃 아래, 우리가 처음 만난 날', author: 'writer_hana', genre: '로맨스', views: '8.3k', emoji: '🌸', bg: '#fce8f0' },
    { id: 2, title: '천하제일검객의 제자', author: 'sword_master', genre: '무협', views: '6.1k', emoji: '⚔️', bg: '#f5ece0' },
    { id: 3, title: '2247년, 마지막 우주', author: 'cosmos99', genre: 'SF', views: '4.7k', emoji: '🚀', bg: '#e0ecf8' },
    { id: 4, title: '용사여, 마왕성을 공략하라', author: 'dragon_k', genre: '판타지', views: '7.8k', emoji: '🐉', bg: '#e8f5e0' },
]

const TRENDING = [
    { rank: 1, title: '고요한 저택의 밤', genre: '공포·미스터리' },
    { rank: 2, title: '벚꽃 아래, 우리가...', genre: '로맨스' },
    { rank: 3, title: '천하제일검객', genre: '무협' },
]

const NAV_ITEMS = [
    { icon: '🏠', label: '홈', active: true },
    { icon: '🔍', label: '탐색', active: false },
    { icon: '✦', label: '제작', active: false },
    { icon: '🎮', label: '내 플레이', active: false },
    { icon: '👤', label: '프로필', active: false },
]

export default function Home() {
    const [activeGenre, setActiveGenre] = useState('전체')

    return (
        <div className="home-root">
            <header className="home-header">
                <div className="home-logo">DMU<span className="logo-dot">·</span>AI</div>
                <div className="home-search">
                    <span>🔍</span>
                    <input type="text" placeholder="시나리오, 장르, 크리에이터 검색" />
                </div>
                <div className="home-header-right">
                    <button className="btn-outline">로그인</button>
                    <button className="btn-primary">✦ 제작</button>
                </div>
            </header>

            <div className="home-body">
                <aside className="home-sidebar">
                    <div className="sidebar-section-label">탐색</div>
                    <div className="sidebar-item active">🔥 인기</div>
                    <div className="sidebar-item">✨ 신작</div>
                    <div className="sidebar-item">⭐ 평점순</div>
                    <div className="sidebar-divider" />
                    <div className="sidebar-section-label">장르</div>
                    {['전체', '로맨스', '무협', '공포', 'SF', '판타지'].map((g) => (
                        <div key={g} className={`sidebar-genre-item ${activeGenre === g ? 'active' : ''}`} onClick={() => setActiveGenre(g)}>
                            <span className="genre-dot" />{g}
                        </div>
                    ))}
                </aside>

                <main className="home-main">
                    <div className="genre-chips">
                        {GENRES.map((g) => (
                            <button key={g} className={`genre-chip ${activeGenre === g ? 'active' : ''}`} onClick={() => setActiveGenre(g)}>
                                {g}
                            </button>
                        ))}
                    </div>

                    <div className="featured-banner">
                        <div className="featured-badge">✦ 에디터 픽</div>
                        <div className="featured-genre-tag">{FEATURED.emoji} {FEATURED.genre}</div>
                        <h2 className="featured-title">{FEATURED.title}</h2>
                        <div className="featured-meta">
                            <span>👁 {FEATURED.views}</span>
                            <span>❤️ {FEATURED.likes}</span>
                        </div>
                        <button className="featured-play-btn">▶ 플레이</button>
                    </div>

                    <section className="scenario-section">
                        <h3 className="section-title">📚 인기 시나리오</h3>
                        <div className="scenario-grid">
                            {SCENARIOS.map((s) => (
                                <div key={s.id} className="scenario-card">
                                    <div className="card-thumb" style={{ background: s.bg }}>
                                        <span className="card-genre-badge">{s.genre}</span>
                                        <span className="card-emoji">{s.emoji}</span>
                                    </div>
                                    <div className="card-info">
                                        <div className="card-title">{s.title}</div>
                                        <div className="card-meta">
                                            <span>{s.author}</span>
                                            <span>👁 {s.views}</span>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                </main>

                <aside className="home-right-panel">
                    <div className="panel-section-label">실시간 인기</div>
                    <div className="trending-list">
                        {TRENDING.map((t) => (
                            <div key={t.rank} className="trending-item">
                                <span className={`trending-rank ${t.rank === 1 ? 'rank-1' : ''}`}>{t.rank}</span>
                                <div>
                                    <div className="trending-title">{t.title}</div>
                                    <div className="trending-genre">{t.genre}</div>
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="panel-divider" />
                    <div className="panel-section-label">크리에이터</div>
                    <div className="creator-list">
                        <div className="creator-item"><div className="creator-avatar">✍️</div><span className="creator-name">writer_hana</span></div>
                        <div className="creator-item"><div className="creator-avatar">⚔️</div><span className="creator-name">sword_master</span></div>
                    </div>
                </aside>
            </div>

            <nav className="bottom-nav">
                {NAV_ITEMS.map((item) => (
                    <div key={item.label} className={`bottom-nav-item ${item.active ? 'active' : ''}`}>
                        <span className="bottom-nav-icon">{item.icon}</span>
                        <span className="bottom-nav-label">{item.label}</span>
                    </div>
                ))}
            </nav>
        </div>
    )
}