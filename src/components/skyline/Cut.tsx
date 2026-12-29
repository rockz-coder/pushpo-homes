import React from 'react'

/** Sizes of the cut-out pictures in public/homes: they keep the page still while they load. */
export const CUT: Record<string, { day: [number, number]; night: [number, number] }> = {
  psc: { day: [907, 675], night: [675, 395] },
  esk: { day: [739, 839], night: [774, 811] },
  cgp: { day: [683, 922], night: [801, 912] },
  dgc: { day: [555, 920], night: [564, 910] },
}

/** A building without its background: the day picture and the night picture on top of each other. */
export const Cut: React.FC<{ code: string; alt: string; first?: boolean }> = ({
  code,
  alt,
  first,
}) => {
  const s = CUT[code]
  return (
    <span className="sk-b-pic" style={{ '--ar': s.day[0] / s.day[1] } as React.CSSProperties}>
      {(['day', 'night'] as const).map((k) => (
        // eslint-disable-next-line @next/next/no-img-element -- transparent cut-outs, already small
        <img
          alt={k === 'day' ? alt : ''}
          className={k}
          fetchPriority={first && k === 'day' ? 'high' : undefined}
          height={s[k][1]}
          key={k}
          src={`/homes/${code}-${k}.webp`}
          width={s[k][0]}
        />
      ))}
    </span>
  )
}

/** Trees and the ground of a scene. trees = [picture, place in %, height] */
export const Garden: React.FC<{ trees: [number, number, number][] }> = ({ trees }) => (
  <>
    <span aria-hidden="true" className="sk-trees">
      {trees.map(([n, x, h]) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          alt=""
          key={x}
          src={`/homes/tree-${n}.webp`}
          style={{ '--x': `${x}%`, '--h': h } as React.CSSProperties}
        />
      ))}
    </span>
    <span aria-hidden="true" className="sk-ground" />
  </>
)
