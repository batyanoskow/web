import cabinImage from '../img/Bitmap.png';

export default function MaterialsSection() {
    return (
        <section className="main__materials materials">
            <div className="materials__inner">
                <div className="materials__content">
                    <p className="catalog__eyebrow">Made with intention</p>
                    <h2 className="section__title">Durable materials</h2>
                    <p className="materials__text">
                        Every EcoCabin pairs high insulation with natural, responsibly sourced materials. Wood is light, flexible, and efficient to build with, creating a home that feels considered from the structure outward.
                    </p>
                    <a className="btn btn--outline" href="#craft">Read about our craft</a>
                </div>
                <div className="materials__image-wrapper">
                    <img src={cabinImage} alt="Natural timber used in an EcoCabin" className="materials__image" />
                </div>
            </div>
        </section>
    );
}