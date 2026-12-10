export const TelechargerIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M13 10h5l-6 6-6-6h5V3h2v7zM4 19h16v2H4v-2z" fill="currentColor" />
  </svg>
);

export const triggerDownload = (src: string) => {
  const link = document.createElement('a');
  link.href = src;
  link.download = src.split('/').pop() ?? src;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};
