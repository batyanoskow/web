import { useField } from 'formik';

export default function FormError({ name }) {
    const [, meta] = useField(name);
    if (!meta.touched || !meta.error) return null;
    return <span className="field-error" role="alert">{meta.error}</span>;
}