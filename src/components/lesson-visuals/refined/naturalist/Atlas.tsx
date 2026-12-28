import styles from "./Atlas.module.css";

function Specimen({
  name,
  x,
  y,
  size,
  ratio = 1,
}: {
  name: string;
  x: number;
  y: number;
  size: number;
  ratio?: number;
}) {
  return (
    <image
      href={`/atlas/${name}.webp`}
      x={x}
      y={y}
      width={size}
      height={size * ratio}
      preserveAspectRatio="xMidYMid meet"
      style={{ mixBlendMode: "multiply" }}
    />
  );
}

function Key({
  x,
  y,
  px,
  py,
  children,
}: {
  x: number;
  y: number;
  px: number;
  py: number;
  children: string;
}) {
  const left = x < px;
  const start = x + (left ? 1 : -1) * (py < y ? children.length * 9.6 : 16);
  const elbow = y + 6;
  const line = `M${x} ${elbow} H${start} L${px} ${py}`;
  return (
    <g>
      <path d={line} stroke="white" strokeWidth="3.6" fill="none" />
      <path d={line} stroke="#263746" strokeWidth="1.25" fill="none" />
      <circle cx={px} cy={py} r="3" stroke="white" fill="#192b3a" strokeWidth="1.2" />
      <text
        x={x}
        y={y}
        textAnchor={left ? "start" : "end"}
        fontSize="18"
        fontWeight="650"
        paintOrder="stroke"
        stroke="#fff"
        strokeWidth={4}
        strokeLinejoin="round"
        fill="#17212a"
      >
        {children}
      </text>
    </g>
  );
}

function Pollen({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      {[
        [0, 0],
        [6, -4],
        [7, 4],
        [-6, -3],
        [-4, 6],
      ].map(([u, v], i) => (
        <g key={i} transform={`translate(${u} ${v})`}>
          <circle
            r="3.4"
            fill="#ffbe25"
            stroke="#984909"
            strokeWidth=".9"
            strokeDasharray="1 0.6"
          />
          <circle cx="-1" cy="-1" r="1.25" fill="#fff3a7" />
        </g>
      ))}
    </g>
  );
}

export function pollination(step: number, id: string) {
  if (step === 2)
    return (
      <>
        <Specimen name="fleur" x={7} y={52} size={110} />
        <path
          d="M118 106h37m-9-8 9 8-9 8"
          stroke="#46725e"
          fill="none"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <Specimen name="pomme" x={153} y={41} size={156} />
        <Key x={347} y={44} px={239} py={127}>
          Pépins
        </Key>
        <Key x={18} y={174} px={69} py={100}>
          Fleur
        </Key>
      </>
    );
  if (step === 1)
    return (
      <>
        <defs>
          <clipPath id={id + "-macro"}>
            <circle cx={125} cy={118} r={88} />
          </clipPath>
        </defs>
        <g clipPath={`url(#${id}-macro)`}>
          <Specimen name="stigmate" x={15} y={40} size={220} />
        </g>
        <circle cx={125} cy={118} r={88} fill="none" stroke="#cfb9a2" />
        <g className={styles.deposit}>
          <Pollen x={120} y={77} />
        </g>
        <Key x={337} y={56} px={119} py={72}>
          Pollen
        </Key>
        <Key x={339} y={135} px={144} py={83}>
          Stigmate
        </Key>
      </>
    );
  return (
    <>
      <Specimen name="fleur" x={8} y={53} size={162} />
      <g className={styles.flight}>
        <Specimen name="osmie" x={115} y={26} size={172} />
        <Pollen x={174} y={131} />
      </g>
      <Key x={16} y={29} px={89} py={106}>
        Étamine
      </Key>
      <Key x={341} y={178} px={174} py={131}>
        Pollen
      </Key>
    </>
  );
}

export function mediterranean(step: number) {
  if (step === 0)
    return (
      <>
        <Specimen name="salade" x={71} y={17} size={202} />
        <Key x={12} y={36} px={131} py={79}>
          Pois chiches
        </Key>
        <Key x={346} y={190} px={227} py={166}>
          Pain
        </Key>
        <Key x={13} y={180} px={111} py={180}>
          Abricot
        </Key>
      </>
    );
  if (step === 1)
    return (
      <>
        <Specimen name="daurade" x={4} y={7} size={217} />
        <Specimen name="huile" x={223} y={19} size={129} />
        <Key x={16} y={31} px={79} py={101}>
          Poisson
        </Key>
        <Key x={346} y={186} px={291} py={97}>
          Huile d’olive
        </Key>
      </>
    );
  return (
    <>
      <Specimen name="salade" x={5} y={20} size={166} />
      <Specimen name="soupe" x={185} y={20} size={166} />
      <text x={89} y={203} fontSize={18} fontWeight={650} textAnchor="middle" fill="#17212a">
        Salade
      </text>
      <text x={269} y={203} fontSize={18} fontWeight={650} textAnchor="middle" fill="#17212a">
        Soupe
      </text>
    </>
  );
}

export function tooth(step: number, id: string) {
  if (step === 0)
    return (
      <>
        <Specimen name="molaire" x={106} y={3} size={148} ratio={1.5} />
        <Key x={13} y={45} px={128} py={35}>
          Émail
        </Key>
        <Key x={349} y={47} px={217} py={73}>
          Dentine
        </Key>
        <Key x={347} y={143} px={194} py={83}>
          Pulpe
        </Key>
      </>
    );
  const loss = step === 1;
  return (
    <>
      <Specimen name="molaire" x={0} y={17} size={123} ratio={1.5} />
      <path
        d="M59 27L186 47M59 67L171 138"
        stroke="#687c89"
        strokeWidth="1.3"
        strokeDasharray="4 4"
      />
      <circle cx={45} cy={47} r={22} stroke="#244659" strokeWidth="1.8" fill="none" />
      <defs>
        <clipPath id={id + "-lens"}>
          <circle cx={254} cy={107} r={89} />
        </clipPath>
      </defs>
      <g clipPath={`url(#${id}-lens)`}>
        <Specimen name="email" x={162} y={15} size={184} />
        <g className={loss ? styles.outward : styles.inward}>
          {[227, 249, 272].map((x, i) => (
            <g key={x} transform={`translate(${x} ${(i % 2) * 7})`}>
              <path
                d={loss ? "M0 113V72m-5 5 5-6 5 6" : "M0 70v42m-5-6 5 6 5-6"}
                stroke={loss ? "#964324" : "#12606b"}
                strokeWidth={2}
                fill="none"
                strokeLinecap="round"
              />
              <circle
                cy={loss ? 87 : 91}
                r="5"
                fill={loss ? "#ce6228" : "#13858b"}
                stroke="white"
                strokeWidth="1.2"
              />
            </g>
          ))}
        </g>
      </g>
      <circle cx={254} cy={107} r={89} fill="none" stroke="#455a68" strokeWidth="1.5" />
      <text
        x={254}
        y={56}
        textAnchor="middle"
        fontSize="18"
        fontWeight="650"
        paintOrder="stroke"
        stroke="#fff"
        strokeWidth={4}
        strokeLinejoin="round"
        fill="#17212a"
      >
        {loss ? "Acidité" : "Salive"}
      </text>
      <text
        x={254}
        y={158}
        textAnchor="middle"
        fontSize="18"
        fontWeight="650"
        paintOrder="stroke"
        stroke="#fff"
        strokeWidth={4}
        strokeLinejoin="round"
        fill="#17212a"
      >
        Émail
      </text>
    </>
  );
}
