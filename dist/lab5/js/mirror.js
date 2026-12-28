const consoleView = document.querySelector('#console-view');
const nativeLog = console.log.bind(console);

console.log = (...args) => {
  nativeLog(...args);
  const line = document.createElement('span');
  line.style.animationDelay = `${consoleView.children.length * 90}ms`;
  line.textContent = args.map((item) => (typeof item === 'string' ? item : JSON.stringify(item))).join(' ');
  consoleView.append(line);
};
