import { useState } from 'react';

export default function Accordion({ items }) {
  const [open, setOpen] = useState(0);

  return (
    <div className="accordion">
      {items.map(([question, answer], index) => (
        <div key={question} className={`acc-item ${open === index ? 'open' : ''}`}>
          <button className="acc-head" onClick={() => setOpen(open === index ? -1 : index)}>
            <span className="acc-num">{index + 1}</span>
            <span className="acc-q">{question}</span>
            <span className="acc-chevron" />
          </button>
          <div className="acc-body">
            <div><p>{answer}</p></div>
          </div>
        </div>
      ))}
    </div>
  );
}
