
function PageHeader({ title, subtitle }) {
  return (
    <section className="page-header">
      <div className="container">
        <p className="eyebrow">STUDENT LEARNING PORTAL</p>
        <h1>{title}</h1>
        {subtitle && <p>{subtitle}</p>}
      </div>
    </section>
  );
}

export default PageHeader;
