import React from "react";

export default function FloatCta({ ctaLabel = "無料デモを試す" }) {
  const [visible, setVisible] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className={`float-cta ${visible ? "is-visible" : ""}`}>
      <a href="https://lin.ee/Ylkgx2M" className="btn btn--primary">{ctaLabel} <span className="btn__arrow">›</span></a>
    </div>
  );
}
