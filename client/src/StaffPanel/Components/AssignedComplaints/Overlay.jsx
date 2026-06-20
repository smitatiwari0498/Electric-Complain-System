const Overlay = ({ open, onClose }) => {
  return (
    <div
      onClick={onClose}
      className={`fixed inset-0 bg-black transition-opacity duration-300 z-40 ${
        open ? "opacity-50 visible" : "opacity-0 invisible"
      }`}
    />
  );
};

export default Overlay;