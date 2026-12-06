import styles from '../Kinotaro.module.scss';
export const cx = (names) => names.split(/\s+/).filter(Boolean).map(name => styles[name] || name).join(' ');
