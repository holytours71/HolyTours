export default function SectionHead({ title, text, children, style }) {
  return (
    <div className="head rv" style={style}>
      <div><h2>{title}</h2>{text && <p>{text}</p>}</div>
      {children}
    </div>
  );
}
