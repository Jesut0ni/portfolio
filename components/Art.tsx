import type { ArtName } from "@/lib/content";

// Cut-paper pictures. The "cut" and "wax" filters they use are defined in the layout.
const pictures: Record<ArtName, { height: number; label: string; shapes: React.ReactNode }> = {
  banks: {
    height: 400,
    label: "Cut-paper picture of banks with on and off switches",
    shapes: (
      <>
        <rect width="800" height="400" fill="#27408b" />
        <g filter="url(#cut)">
          <circle cx="700" cy="70" r="120" fill="#1f6b4a" />
          <rect
            x="400"
            y="60"
            width="330"
            height="90"
            rx="3"
            fill="#f4efe6"
            transform="rotate(-2 565.0 105.0)"
          />
          <rect
            x="420"
            y="165"
            width="330"
            height="90"
            rx="3"
            fill="#f0a9b4"
            transform="rotate(1.5 585.0 210.0)"
          />
          <rect
            x="395"
            y="272"
            width="330"
            height="90"
            rx="3"
            fill="#f4efe6"
            transform="rotate(-1 560.0 317.0)"
          />
          <g transform="translate(430 72) scale(0.52)">
            <path d="M0 40L60 0L120 40Z" fill="#27408b" />
            <rect x="10" y="50" width="16" height="48" fill="#27408b" />
            <rect x="38" y="50" width="16" height="48" fill="#27408b" />
            <rect x="66" y="50" width="16" height="48" fill="#27408b" />
            <rect x="94" y="50" width="16" height="48" fill="#27408b" />
            <rect y="106" width="120" height="16" fill="#27408b" />
          </g>
          <g transform="translate(450 178) scale(0.52)">
            <path d="M0 40L60 0L120 40Z" fill="#27408b" />
            <rect x="10" y="50" width="16" height="48" fill="#27408b" />
            <rect x="38" y="50" width="16" height="48" fill="#27408b" />
            <rect x="66" y="50" width="16" height="48" fill="#27408b" />
            <rect x="94" y="50" width="16" height="48" fill="#27408b" />
            <rect y="106" width="120" height="16" fill="#27408b" />
          </g>
          <g transform="translate(425 284) scale(0.52)">
            <path d="M0 40L60 0L120 40Z" fill="#27408b" />
            <rect x="10" y="50" width="16" height="48" fill="#27408b" />
            <rect x="38" y="50" width="16" height="48" fill="#27408b" />
            <rect x="66" y="50" width="16" height="48" fill="#27408b" />
            <rect x="94" y="50" width="16" height="48" fill="#27408b" />
            <rect y="106" width="120" height="16" fill="#27408b" />
          </g>
          <rect x="605" y="80" width="96" height="50" rx="25" fill="#e9b44c" />
          <circle cx="675" cy="105" r="19" fill="#f4efe6" />
          <rect x="625" y="186" width="96" height="50" rx="25" fill="#8fb8de" />
          <circle cx="651" cy="211" r="19" fill="#f4efe6" />
          <rect x="600" y="292" width="96" height="50" rx="25" fill="#e9b44c" />
          <circle cx="670" cy="317" r="19" fill="#f4efe6" />
        </g>
        <g transform="translate(0 48)">
          <g transform="rotate(-3 185.0 129.0)">
            <g filter="url(#cut)">
              <rect
                x="60"
                y="70"
                width="250"
                height="118"
                rx="3"
                fill="#e9b44c"
                transform="rotate(0 185.0 129.0)"
              />
            </g>
            <text
              x="185.0"
              y="163.56"
              textAnchor="middle"
              className="display-type"
              fontWeight="800"
              fontSize="96"
              letterSpacing="-3"
              wordSpacing="10"
              fill="#1c1a16"
            >
              Live
            </text>
          </g>
          <text x="70" y="245" className="hand-type" fontSize="40" fill="#f4efe6">
            no engineer needed
          </text>
        </g>
      </>
    ),
  },
  calendar: {
    height: 400,
    label: "Cut-paper calendar of thirty days with the last one ticked",
    shapes: (
      <>
        <rect width="800" height="400" fill="#e9b44c" />
        <g filter="url(#cut)">
          <circle cx="300" cy="420" r="120" fill="#e2674a" />
          <rect
            x="370"
            y="40"
            width="54"
            height="54"
            rx="3"
            fill="#f4efe6"
            transform="rotate(-3 397.0 67.0)"
          />
          <rect
            x="436"
            y="40"
            width="54"
            height="54"
            rx="3"
            fill="#f4efe6"
            transform="rotate(-1 463.0 67.0)"
          />
          <rect
            x="502"
            y="40"
            width="54"
            height="54"
            rx="3"
            fill="#f4efe6"
            transform="rotate(1 529.0 67.0)"
          />
          <rect
            x="568"
            y="40"
            width="54"
            height="54"
            rx="3"
            fill="#f4efe6"
            transform="rotate(3 595.0 67.0)"
          />
          <rect
            x="634"
            y="40"
            width="54"
            height="54"
            rx="3"
            fill="#1f6b4a"
            transform="rotate(-2 661.0 67.0)"
          />
          <rect
            x="700"
            y="40"
            width="54"
            height="54"
            rx="3"
            fill="#f4efe6"
            transform="rotate(0 727.0 67.0)"
          />
          <rect
            x="370"
            y="106"
            width="54"
            height="54"
            rx="3"
            fill="#f4efe6"
            transform="rotate(2 397.0 133.0)"
          />
          <rect
            x="436"
            y="106"
            width="54"
            height="54"
            rx="3"
            fill="#f4efe6"
            transform="rotate(-3 463.0 133.0)"
          />
          <rect
            x="502"
            y="106"
            width="54"
            height="54"
            rx="3"
            fill="#1f6b4a"
            transform="rotate(-1 529.0 133.0)"
          />
          <rect
            x="568"
            y="106"
            width="54"
            height="54"
            rx="3"
            fill="#f4efe6"
            transform="rotate(1 595.0 133.0)"
          />
          <rect
            x="634"
            y="106"
            width="54"
            height="54"
            rx="3"
            fill="#f4efe6"
            transform="rotate(3 661.0 133.0)"
          />
          <rect
            x="700"
            y="106"
            width="54"
            height="54"
            rx="3"
            fill="#f4efe6"
            transform="rotate(-2 727.0 133.0)"
          />
          <rect
            x="370"
            y="172"
            width="54"
            height="54"
            rx="3"
            fill="#f4efe6"
            transform="rotate(0 397.0 199.0)"
          />
          <rect
            x="436"
            y="172"
            width="54"
            height="54"
            rx="3"
            fill="#f4efe6"
            transform="rotate(2 463.0 199.0)"
          />
          <rect
            x="502"
            y="172"
            width="54"
            height="54"
            rx="3"
            fill="#f4efe6"
            transform="rotate(-3 529.0 199.0)"
          />
          <rect
            x="568"
            y="172"
            width="54"
            height="54"
            rx="3"
            fill="#1f6b4a"
            transform="rotate(-1 595.0 199.0)"
          />
          <rect
            x="634"
            y="172"
            width="54"
            height="54"
            rx="3"
            fill="#f4efe6"
            transform="rotate(1 661.0 199.0)"
          />
          <rect
            x="700"
            y="172"
            width="54"
            height="54"
            rx="3"
            fill="#f4efe6"
            transform="rotate(3 727.0 199.0)"
          />
          <rect
            x="370"
            y="238"
            width="54"
            height="54"
            rx="3"
            fill="#f4efe6"
            transform="rotate(-2 397.0 265.0)"
          />
          <rect
            x="436"
            y="238"
            width="54"
            height="54"
            rx="3"
            fill="#1f6b4a"
            transform="rotate(0 463.0 265.0)"
          />
          <rect
            x="502"
            y="238"
            width="54"
            height="54"
            rx="3"
            fill="#f4efe6"
            transform="rotate(2 529.0 265.0)"
          />
          <rect
            x="568"
            y="238"
            width="54"
            height="54"
            rx="3"
            fill="#f4efe6"
            transform="rotate(-3 595.0 265.0)"
          />
          <rect
            x="634"
            y="238"
            width="54"
            height="54"
            rx="3"
            fill="#f4efe6"
            transform="rotate(-1 661.0 265.0)"
          />
          <rect
            x="700"
            y="238"
            width="54"
            height="54"
            rx="3"
            fill="#f4efe6"
            transform="rotate(1 727.0 265.0)"
          />
          <rect
            x="370"
            y="304"
            width="54"
            height="54"
            rx="3"
            fill="#1f6b4a"
            transform="rotate(3 397.0 331.0)"
          />
          <rect
            x="436"
            y="304"
            width="54"
            height="54"
            rx="3"
            fill="#f4efe6"
            transform="rotate(-2 463.0 331.0)"
          />
          <rect
            x="502"
            y="304"
            width="54"
            height="54"
            rx="3"
            fill="#f4efe6"
            transform="rotate(0 529.0 331.0)"
          />
          <rect
            x="568"
            y="304"
            width="54"
            height="54"
            rx="3"
            fill="#f4efe6"
            transform="rotate(2 595.0 331.0)"
          />
          <rect
            x="634"
            y="304"
            width="54"
            height="54"
            rx="3"
            fill="#f4efe6"
            transform="rotate(-3 661.0 331.0)"
          />
          <rect
            x="700"
            y="304"
            width="54"
            height="54"
            rx="3"
            fill="#e2674a"
            transform="rotate(-1 727.0 331.0)"
          />
        </g>
        <path
          d="M712 330l12 13 22-28"
          fill="none"
          stroke="#f4efe6"
          strokeWidth="9"
          strokeLinecap="round"
          strokeLinejoin="round"
          filter="url(#wax)"
        />
        <g transform="translate(0 48)">
          <g transform="rotate(-3 190.0 122.0)">
            <g filter="url(#cut)">
              <rect
                x="45"
                y="70"
                width="290"
                height="104"
                rx="3"
                fill="#f4efe6"
                transform="rotate(0 190.0 122.0)"
              />
            </g>
            <text
              x="190.0"
              y="147.2"
              textAnchor="middle"
              className="display-type"
              fontWeight="800"
              fontSize="70"
              letterSpacing="-3"
              wordSpacing="10"
              fill="#1c1a16"
            >
              30 days
            </text>
          </g>
          <text x="60" y="235" className="hand-type" fontSize="40" fill="#1c1a16">
            discovery to launch
          </text>
        </g>
      </>
    ),
  },
  claims: {
    height: 400,
    label: "Cut-paper claims splitting in two: most are ticked, one goes to a person",
    shapes: (
      <>
        <rect width="800" height="400" fill="#1f6b4a" />
        <g filter="url(#cut)">
          <circle cx="760" cy="20" r="130" fill="#e9b44c" />
          <g transform="rotate(-8 435 170)">
            <rect
              x="375"
              y="95"
              width="120"
              height="150"
              rx="3"
              fill="#f4efe6"
              transform="rotate(0 435.0 170.0)"
            />
            <rect
              x="393"
              y="117"
              width="54"
              height="12"
              rx="3"
              fill="#1f6b4a"
              transform="rotate(0 420.0 123.0)"
            />
            <rect
              x="393"
              y="147"
              width="84"
              height="7"
              rx="3"
              fill="#1c1a16"
              transform="rotate(0 435.0 150.5)"
            />
            <rect
              x="393"
              y="169"
              width="62"
              height="7"
              rx="3"
              fill="#1c1a16"
              transform="rotate(0 424.0 172.5)"
            />
            <rect
              x="393"
              y="191"
              width="84"
              height="7"
              rx="3"
              fill="#1c1a16"
              transform="rotate(0 435.0 194.5)"
            />
            <rect
              x="393"
              y="213"
              width="62"
              height="7"
              rx="3"
              fill="#1c1a16"
              transform="rotate(0 424.0 216.5)"
            />
          </g>
          <g transform="rotate(4 465 185)">
            <rect
              x="405"
              y="110"
              width="120"
              height="150"
              rx="3"
              fill="#f4efe6"
              transform="rotate(0 465.0 185.0)"
            />
            <rect
              x="423"
              y="132"
              width="54"
              height="12"
              rx="3"
              fill="#1f6b4a"
              transform="rotate(0 450.0 138.0)"
            />
            <rect
              x="423"
              y="162"
              width="84"
              height="7"
              rx="3"
              fill="#1c1a16"
              transform="rotate(0 465.0 165.5)"
            />
            <rect
              x="423"
              y="184"
              width="62"
              height="7"
              rx="3"
              fill="#1c1a16"
              transform="rotate(0 454.0 187.5)"
            />
            <rect
              x="423"
              y="206"
              width="84"
              height="7"
              rx="3"
              fill="#1c1a16"
              transform="rotate(0 465.0 209.5)"
            />
            <rect
              x="423"
              y="228"
              width="62"
              height="7"
              rx="3"
              fill="#1c1a16"
              transform="rotate(0 454.0 231.5)"
            />
          </g>
          <g transform="rotate(3 680 110)">
            <rect
              x="620"
              y="35"
              width="120"
              height="150"
              rx="3"
              fill="#f4efe6"
              transform="rotate(0 680.0 110.0)"
            />
            <rect
              x="638"
              y="57"
              width="54"
              height="12"
              rx="3"
              fill="#1f6b4a"
              transform="rotate(0 665.0 63.0)"
            />
            <rect
              x="638"
              y="87"
              width="84"
              height="7"
              rx="3"
              fill="#1c1a16"
              transform="rotate(0 680.0 90.5)"
            />
            <rect
              x="638"
              y="109"
              width="62"
              height="7"
              rx="3"
              fill="#1c1a16"
              transform="rotate(0 669.0 112.5)"
            />
            <rect
              x="638"
              y="131"
              width="84"
              height="7"
              rx="3"
              fill="#1c1a16"
              transform="rotate(0 680.0 134.5)"
            />
            <rect
              x="638"
              y="153"
              width="62"
              height="7"
              rx="3"
              fill="#1c1a16"
              transform="rotate(0 669.0 156.5)"
            />
          </g>
          <circle cx="735" cy="175" r="34" fill="#e9b44c" />
          <g transform="rotate(-3 660 300)">
            <rect
              x="600"
              y="225"
              width="120"
              height="150"
              rx="3"
              fill="#f0a9b4"
              transform="rotate(0 660.0 300.0)"
            />
            <rect
              x="618"
              y="247"
              width="54"
              height="12"
              rx="3"
              fill="#e2674a"
              transform="rotate(0 645.0 253.0)"
            />
            <rect
              x="618"
              y="277"
              width="84"
              height="7"
              rx="3"
              fill="#1c1a16"
              transform="rotate(0 660.0 280.5)"
            />
            <rect
              x="618"
              y="299"
              width="62"
              height="7"
              rx="3"
              fill="#1c1a16"
              transform="rotate(0 649.0 302.5)"
            />
            <rect
              x="618"
              y="321"
              width="84"
              height="7"
              rx="3"
              fill="#1c1a16"
              transform="rotate(0 660.0 324.5)"
            />
            <rect
              x="618"
              y="343"
              width="62"
              height="7"
              rx="3"
              fill="#1c1a16"
              transform="rotate(0 649.0 346.5)"
            />
          </g>
          <circle cx="752" cy="285" r="30" fill="#e2674a" />
          <path d="M700 400c0-54 22-78 52-78s52 24 52 78z" fill="#e2674a" />
        </g>
        <path
          d="M548 165C580 150 585 125 605 118M548 215C575 240 575 265 592 285"
          fill="none"
          stroke="#e9b44c"
          strokeWidth="8"
          strokeLinecap="round"
          strokeLinejoin="round"
          filter="url(#wax)"
        />
        <path
          d="M720 176l11 12 20-24"
          fill="none"
          stroke="#1c1a16"
          strokeWidth="8"
          strokeLinecap="round"
          strokeLinejoin="round"
          filter="url(#wax)"
        />
        <g transform="translate(0 48)">
          <g transform="rotate(-3 177.5 124.0)">
            <g filter="url(#cut)">
              <rect
                x="60"
                y="65"
                width="235"
                height="118"
                rx="3"
                fill="#f4efe6"
                transform="rotate(0 177.5 124.0)"
              />
            </g>
            <text
              x="177.5"
              y="158.56"
              textAnchor="middle"
              className="display-type"
              fontWeight="800"
              fontSize="96"
              letterSpacing="-3"
              wordSpacing="10"
              fill="#1c1a16"
            >
              40%
            </text>
          </g>
          <text x="66" y="240" className="hand-type" fontSize="40" fill="#f4efe6">
            less time per claim
          </text>
        </g>
      </>
    ),
  },
  phone: {
    height: 400,
    label: "Cut-paper phone with a doctor chat on it",
    shapes: (
      <>
        <rect width="800" height="400" fill="#e2674a" />
        <g filter="url(#cut)">
          <circle cx="700" cy="330" r="150" fill="#e9b44c" />
          <circle cx="420" cy="60" r="80" fill="#f0a9b4" />
          <rect
            x="480"
            y="35"
            width="200"
            height="400"
            rx="26"
            fill="#1c1a16"
            transform="rotate(4 580.0 235.0)"
          />
          <rect
            x="496"
            y="55"
            width="168"
            height="380"
            rx="14"
            fill="#f4efe6"
            transform="rotate(4 580.0 245.0)"
          />
          <circle cx="590" cy="115" r="34" fill="#e2674a" />
          <rect
            x="510"
            y="180"
            width="105"
            height="42"
            rx="14"
            fill="#f0a9b4"
            transform="rotate(4 562.5 201.0)"
          />
          <rect
            x="545"
            y="240"
            width="105"
            height="42"
            rx="14"
            fill="#1f6b4a"
            transform="rotate(4 597.5 261.0)"
          />
          <rect
            x="500"
            y="300"
            width="120"
            height="42"
            rx="14"
            fill="#f0a9b4"
            transform="rotate(4 560.0 321.0)"
          />
        </g>
        <path
          d="M588 97v36M570 115h36"
          fill="none"
          stroke="#f4efe6"
          strokeWidth="10"
          strokeLinecap="round"
          strokeLinejoin="round"
          filter="url(#wax)"
        />
        <g transform="translate(0 48)">
          <g transform="rotate(-3 205.0 129.0)">
            <g filter="url(#cut)">
              <rect
                x="45"
                y="70"
                width="320"
                height="118"
                rx="3"
                fill="#f4efe6"
                transform="rotate(0 205.0 129.0)"
              />
            </g>
            <text
              x="205.0"
              y="159.24"
              textAnchor="middle"
              className="display-type"
              fontWeight="800"
              fontSize="84"
              letterSpacing="-3"
              wordSpacing="10"
              fill="#1c1a16"
            >
              3,000+
            </text>
          </g>
          <text x="66" y="245" className="hand-type" fontSize="40" fill="#f4efe6">
            people on JEAY
          </text>
        </g>
      </>
    ),
  },
  records: {
    height: 400,
    label: "Cut-paper medical record turning into neat rows of data",
    shapes: (
      <>
        <rect width="800" height="400" fill="#8fb8de" />
        <g filter="url(#cut)">
          <circle cx="60" cy="40" r="110" fill="#1f6b4a" />
          <g transform="rotate(-9 425 195)">
            <rect
              x="365"
              y="120"
              width="120"
              height="150"
              rx="3"
              fill="#f4efe6"
              transform="rotate(0 425.0 195.0)"
            />
            <rect
              x="383"
              y="142"
              width="54"
              height="12"
              rx="3"
              fill="#e2674a"
              transform="rotate(0 410.0 148.0)"
            />
            <rect
              x="383"
              y="172"
              width="84"
              height="7"
              rx="3"
              fill="#1c1a16"
              transform="rotate(0 425.0 175.5)"
            />
            <rect
              x="383"
              y="194"
              width="62"
              height="7"
              rx="3"
              fill="#1c1a16"
              transform="rotate(0 414.0 197.5)"
            />
            <rect
              x="383"
              y="216"
              width="84"
              height="7"
              rx="3"
              fill="#1c1a16"
              transform="rotate(0 425.0 219.5)"
            />
            <rect
              x="383"
              y="238"
              width="62"
              height="7"
              rx="3"
              fill="#1c1a16"
              transform="rotate(0 414.0 241.5)"
            />
          </g>
          <g transform="rotate(3 448 210)">
            <rect
              x="388"
              y="135"
              width="120"
              height="150"
              rx="3"
              fill="#f4efe6"
              transform="rotate(0 448.0 210.0)"
            />
            <rect
              x="406"
              y="157"
              width="54"
              height="12"
              rx="3"
              fill="#e2674a"
              transform="rotate(0 433.0 163.0)"
            />
            <rect
              x="406"
              y="187"
              width="84"
              height="7"
              rx="3"
              fill="#1c1a16"
              transform="rotate(0 448.0 190.5)"
            />
            <rect
              x="406"
              y="209"
              width="62"
              height="7"
              rx="3"
              fill="#1c1a16"
              transform="rotate(0 437.0 212.5)"
            />
            <rect
              x="406"
              y="231"
              width="84"
              height="7"
              rx="3"
              fill="#1c1a16"
              transform="rotate(0 448.0 234.5)"
            />
            <rect
              x="406"
              y="253"
              width="62"
              height="7"
              rx="3"
              fill="#1c1a16"
              transform="rotate(0 437.0 256.5)"
            />
          </g>
          <rect
            x="570"
            y="55"
            width="200"
            height="290"
            rx="3"
            fill="#27408b"
            transform="rotate(1 670.0 200.0)"
          />
          <rect
            x="590"
            y="80"
            width="48"
            height="26"
            rx="3"
            fill="#e9b44c"
            transform="rotate(1 614.0 93.0)"
          />
          <rect
            x="650"
            y="80"
            width="100"
            height="26"
            rx="3"
            fill="#f4efe6"
            transform="rotate(1 700.0 93.0)"
          />
          <rect
            x="590"
            y="130"
            width="48"
            height="26"
            rx="3"
            fill="#e9b44c"
            transform="rotate(1 614.0 143.0)"
          />
          <rect
            x="650"
            y="130"
            width="76"
            height="26"
            rx="3"
            fill="#f4efe6"
            transform="rotate(1 688.0 143.0)"
          />
          <rect
            x="590"
            y="180"
            width="48"
            height="26"
            rx="3"
            fill="#e9b44c"
            transform="rotate(1 614.0 193.0)"
          />
          <rect
            x="650"
            y="180"
            width="52"
            height="26"
            rx="3"
            fill="#f4efe6"
            transform="rotate(1 676.0 193.0)"
          />
          <rect
            x="590"
            y="230"
            width="48"
            height="26"
            rx="3"
            fill="#e9b44c"
            transform="rotate(1 614.0 243.0)"
          />
          <rect
            x="650"
            y="230"
            width="100"
            height="26"
            rx="3"
            fill="#f4efe6"
            transform="rotate(1 700.0 243.0)"
          />
          <rect
            x="590"
            y="280"
            width="48"
            height="26"
            rx="3"
            fill="#e9b44c"
            transform="rotate(1 614.0 293.0)"
          />
          <rect
            x="650"
            y="280"
            width="76"
            height="26"
            rx="3"
            fill="#f4efe6"
            transform="rotate(1 688.0 293.0)"
          />
        </g>
        <path
          d="M524 205h34M544 190l15 15-15 15"
          fill="none"
          stroke="#1c1a16"
          strokeWidth="8"
          strokeLinecap="round"
          strokeLinejoin="round"
          filter="url(#wax)"
        />
        <g transform="translate(0 48)">
          <g transform="rotate(-3 167.5 126.0)">
            <g filter="url(#cut)">
              <rect
                x="35"
                y="80"
                width="265"
                height="92"
                rx="3"
                fill="#f4efe6"
                transform="rotate(0 167.5 126.0)"
              />
            </g>
            <text
              x="167.5"
              y="146.88"
              textAnchor="middle"
              className="display-type"
              fontWeight="800"
              fontSize="58"
              letterSpacing="-3"
              wordSpacing="10"
              fill="#1c1a16"
            >
              Records
            </text>
          </g>
          <text x="40" y="232" className="hand-type" fontSize="36" fill="#1c1a16">
            from paper to digital
          </text>
        </g>
      </>
    ),
  },
  shield: {
    height: 500,
    label: "Cut-paper shield with a tick",
    shapes: (
      <>
        <rect width="800" height="500" fill="#27408b" />
        <g filter="url(#cut)">
          <circle cx="640" cy="110" r="120" fill="#e2674a" />
          <path
            d="M400 70L560 125V260C560 350 490 410 400 445C310 410 240 350 240 260V125Z"
            fill="#f4efe6"
          />
        </g>
        <path
          d="M320 255l58 60 108-125"
          fill="none"
          stroke="#1f6b4a"
          strokeWidth="26"
          strokeLinecap="round"
          strokeLinejoin="round"
          filter="url(#wax)"
        />
      </>
    ),
  },
  blocks: {
    height: 500,
    label: "Cut-paper blocks, one plugged in",
    shapes: (
      <>
        <rect width="800" height="500" fill="#e2674a" />
        <g filter="url(#cut)">
          <rect
            x="130"
            y="80"
            width="160"
            height="150"
            rx="3"
            fill="#e9b44c"
            transform="rotate(-2 210.0 155.0)"
          />
          <rect
            x="320"
            y="80"
            width="160"
            height="150"
            rx="3"
            fill="#1f6b4a"
            transform="rotate(0 400.0 155.0)"
          />
          <rect
            x="510"
            y="80"
            width="160"
            height="150"
            rx="3"
            fill="#f4efe6"
            transform="rotate(2 590.0 155.0)"
          />
          <rect
            x="130"
            y="260"
            width="160"
            height="150"
            rx="3"
            fill="#f0a9b4"
            transform="rotate(-2 210.0 335.0)"
          />
          <rect
            x="320"
            y="260"
            width="160"
            height="150"
            rx="3"
            fill="#f4efe6"
            transform="rotate(0 400.0 335.0)"
          />
          <rect
            x="510"
            y="260"
            width="160"
            height="150"
            rx="3"
            fill="#27408b"
            transform="rotate(2 590.0 335.0)"
          />
          <circle cx="210" cy="155" r="30" fill="#1c1a16" />
          <circle cx="400" cy="155" r="30" fill="#f4efe6" />
          <circle cx="590" cy="155" r="30" fill="#1c1a16" />
          <circle cx="210" cy="335" r="30" fill="#1f6b4a" />
          <circle cx="400" cy="335" r="30" fill="#e2674a" />
          <circle cx="590" cy="335" r="30" fill="#e9b44c" />
        </g>
      </>
    ),
  },
};

export function Art({
  name,
  decorative = false,
  className = "",
}: {
  name: ArtName;
  decorative?: boolean;
  className?: string;
}) {
  const { height, label, shapes } = pictures[name];
  return (
    <svg
      className={`art ${className}`.trim()}
      viewBox={`0 0 800 ${height}`}
      preserveAspectRatio="xMidYMid slice"
      {...(decorative ? { "aria-hidden": true } : { role: "img", "aria-label": label })}
    >
      {shapes}
    </svg>
  );
}
