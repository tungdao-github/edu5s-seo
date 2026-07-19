import ReactDOM from 'react-dom';

if (!ReactDOM.findDOMNode) {
  ReactDOM.findDOMNode = (component) => {
    if (!component) return null;
    if (component instanceof Element) return component;
    return null;
  };
}