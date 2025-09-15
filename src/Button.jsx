const Button = ({as: Comp = "button", href, children, className = "", ...props }) => {
    const base =
    "inline-flex items-center gap-2 rounded-2xl px-5 py-3 text-sm font-semibold shadow-sm transition hover:shadow-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 focus:ring-offset-transparent";
    const style = "bg-blue-600 text-white hover:bg-blue-500";
    const el = (
        <Comp className={`${base} ${style} ${className}`} href={href} {...props}>
        {children}
        </Comp>
    );
    return href ? <a href={href}>{el}</a> : el;
}

export default Button;