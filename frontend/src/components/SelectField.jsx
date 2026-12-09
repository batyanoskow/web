export default function SelectField({ label, id, children, ...props }) {
    return (
        <label className="catalog__field" htmlFor={id}>
            <span className="catalog__label">{label}</span>
            <select className="catalog__input" id={id} {...props}>{children}</select>
        </label>
    );
}