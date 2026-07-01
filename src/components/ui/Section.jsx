import Container from "./Container";

export default function Section({
  children,
  className = "",
  background = "transparent",
}) {
  return (
    <section
      className={`py-24 ${className}`}
      style={{ background }}
    >
      <Container>
        {children}
      </Container>
    </section>
  );
}