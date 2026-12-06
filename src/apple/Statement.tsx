import type { ReactNode } from "react";
import { IconChart, IconCompass, IconRocket } from "./icons";

const Chip = ({ icon, label, tone }: { icon: ReactNode; label: string; tone: string }) => (
  <span className={`inline-chip inline-chip--${tone}`} aria-hidden="true">
    {icon}
    {label}
  </span>
);

const Statement = () => (
  <section className="section statement">
    <p className="container statement-text reveal">
      I turn business goals <Chip tone="blue" icon={<IconCompass width={18} height={18} />} label="Discovery" /> into
      products that ship <Chip tone="violet" icon={<IconRocket width={18} height={18} />} label="Production" />{" "}
      <span className="muted">
        and numbers that move <Chip tone="mint" icon={<IconChart width={18} height={18} />} label="+40%" />
      </span>
    </p>
  </section>
);

export default Statement;
