import featureImage from '../img/C0283T01.png';

const features = [
    ['Wood', 'Renewable timber creates a light, sturdy supporting structure.'],
    ['Glass wool', 'Efficient insulation helps keep the indoor climate comfortable.'],
    ['Workmanship', 'Precise construction keeps every detail purposeful.'],
    ['Triple glass', 'High-performance glazing brings in daylight while reducing heat loss.'],
    ['Steel base', 'A strong base supplies the rigidity the cabin needs.'],
    ['Infrared floor', 'Comfortable floor heating pairs with energy from solar panels.']
];

export default function FeaturesSection() {
    return (
        <section className="main__features features">
            <div className="features__inner">
                <div className="features__image-wrapper">
                    <img src={featureImage} alt="EcoCabin exterior and timber detailing" className="features__image" />
                </div>
                <div className="features__grid">
                    {features.map(([title, description]) => (
                        <article className="feature-item" key={title}>
                            <h3 className="feature-item__title">{title}</h3>
                            <p className="feature-item__desc">{description}</p>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}