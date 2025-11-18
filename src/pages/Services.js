/*
  File: Services.js
  Student: Nawriz Ibrahim
  StudentID: 301161181
  Date: 2025-09-25
  Description: Short list of services you offer.
*/
export default function Services() {
  const services = [
    { title: 'Web Development', desc: 'React, Node.js, REST APIs' },
    { title: 'Mobile Apps', desc: 'React Native prototypes and MVPs' },
    { title: 'UI/UX Implementation', desc: 'Accessible, responsive interfaces' },
  ];
  return (
    <section>
      <h2>Services</h2>
      <ul className="services">
        {services.map((s, i) => (
          <li key={i}>
            <h3>{s.title}</h3>
            <p>{s.desc}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
