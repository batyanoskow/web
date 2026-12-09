export default function HeroSection() {
    return (
        <section className="main__hero hero">
            <div className="hero__inner">
                <div className="hero__content">
                    <p className="hero__subtitle">Sustainable tiny houses</p>
                    <h1 className="hero__title">A lighter way to live, built from nature.</h1>
                    <a className="btn btn--primary hero__cta" href="#catalog">Discover the collection</a>
                </div>
                <div className="hero__video" aria-label="Thoughtful homes, made to last">
                    <span className="hero__video-icon" aria-hidden="true">↗</span>
                    <span className="hero__video-text">Thoughtful homes<br />made to last</span>
                </div>
            </div>
        </section>
    );
}
