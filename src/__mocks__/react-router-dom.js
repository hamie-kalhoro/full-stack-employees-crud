// Simple mock for react-router-dom used in tests
const React = require("react");

// Basic Link mock that renders an anchor and accepts `to` and className
exports.Link = ({ children, to, className, ...rest }) =>
  React.createElement("a", { href: to || "#", className, ...rest }, children);

// NavLink mock: supports className as function (react-router-dom behavior)
exports.NavLink = ({ children, to, className, ...rest }) => {
  const cls =
    typeof className === "function"
      ? className({ isActive: false })
      : className;
  // Ignore routing-specific props like 'end' by not spreading them
  return React.createElement(
    "a",
    { href: to || "#", className: cls },
    children
  );
};

exports.BrowserRouter = ({ children }) =>
  React.createElement("div", null, children);
React.createElement("div", null, children);
