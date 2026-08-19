import Image from "next/image";

import { MaterialImage } from "./MaterialImage";
import { MaterialContent } from "./MaterialContent";
import { Connector } from "./Connector";

interface MaterialShowcaseItemProps {
  material: any;
  index: number;
}

export default function MaterialShowcaseItem({
  material,
  index,
}: MaterialShowcaseItemProps) {
  const imageOnLeft = index % 2 === 0;

  return (
    <article className="w-full">
      {/* Desktop */}
      <div
        className={`
                    hidden
                    items-center
                    gap-8
                    md:grid
                    md:grid-cols-[180px_1fr_420px]
                    ${!imageOnLeft ? "md:grid-cols-[420px_1fr_180px]" : ""}
                `}
      >
        {/* IMAGE LEFT */}
        {imageOnLeft && (
          <>
            <MaterialImage material={material} />

            <Connector direction="right" />

            <MaterialContent material={material} index={index} />
          </>
        )}

        {/* IMAGE RIGHT */}
        {!imageOnLeft && (
          <>
            <MaterialContent material={material} index={index} align="right" />

            <Connector direction="left" />

            <MaterialImage material={material} />
          </>
        )}
      </div>

      {/* Mobile */}
      <div className="flex flex-col items-center gap-6 text-center md:hidden">
        <MaterialImage material={material} />

        <MaterialContent material={material} index={index} align="center" />
      </div>
    </article>
  );
}
