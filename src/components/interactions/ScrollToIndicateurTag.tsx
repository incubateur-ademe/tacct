'use client';

export const ScrollToIndicateurTag = ({
  children,
  ancre
}: {
  children: React.ReactNode;
  ancre: string;
}) => {
  const handleScrollToIndicateur = (e: React.MouseEvent) => {
    e.preventDefault();
    const element = document.getElementById(ancre);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <a
      href={`#${ancre}`}
      onClick={handleScrollToIndicateur}
      style={{ cursor: 'pointer', backgroundImage: 'none' }}
    >
      <span
        style={{ textDecoration: 'underline', textUnderlineOffset: '0.2rem' }}
      >
        {children}
      </span>
    </a>
  );
};
