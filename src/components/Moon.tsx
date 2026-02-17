// components/Moon.tsx
type MoonProps = {
  title: string;
  isActive: boolean;
  onClick: () => void;
};

const Moon = ({ title, isActive, onClick }: MoonProps) => {
  return (
    <div
      className="moon"
      onClick={onClick}
      style={{
        background: isActive ? "chocolate" : "darkblue",
      }}
    >
      {title}
    </div>
  );
};

export default Moon;
