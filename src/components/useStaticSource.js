import { useEffect, useState } from 'react';

export default function useStaticSource(dir, files) {
  const [sources, setSources] = useState(null);

  useEffect(() => {
    let cancelled = false;
    setSources(null);
    Promise.all(
      files.map((name) =>
        fetch(`/${dir}/${name}`)
          .then((res) => res.text())
          .then((code) => ({ name, code })),
      ),
    ).then((result) => {
      if (!cancelled) setSources(result);
    });
    return () => {
      cancelled = true;
    };
  }, [dir]);

  return sources;
}
