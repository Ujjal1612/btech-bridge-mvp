window.BTECH_BRIDGE_DATA = {
  subjectsByTrack: {
    "cse-sem1": [
      {
        id: "ma101",
        code: "MA101",
        title: "Engineering Mathematics I",
        credits: 4,
        ltp: "3L · 1T · 0P",
        fromClass12: ["Limits & Continuity", "Differentiation", "Matrices & Determinants"],
        newInBtech: ["Partial Derivatives", "Eigenvalues & Eigenvectors", "Taylor & Maclaurin Series"],
        tip: "Revise Class 12 matrix row operations and derivative formulas first—everything in Unit 1 builds directly on them.",
        checklist: [
          { id: "cse-sem1-ma101-1", label: "Review standard derivative & integration formulas" },
          { id: "cse-sem1-ma101-2", label: "Practice 3x3 determinant and inverse matrix steps" },
          { id: "cse-sem1-ma101-3", label: "Brush up L'Hospital's rule for limits" }
        ]
      },
      {
        id: "cs101",
        code: "CS101",
        title: "Programming for Problem Solving (C)",
        credits: 4,
        ltp: "3L · 0T · 2P",
        fromClass12: ["Flowcharts & Pseudocode", "Number Systems (Binary/Hex)", "Boolean Logic"],
        newInBtech: ["Pointers & Memory Addresses", "Recursion & Stack Frames", "Structures & File Handling"],
        tip: "Don't just memorize syntax—dry-run every loop and pointer trace on paper before typing.",
        checklist: [
          { id: "cse-sem1-cs101-1", label: "Convert decimal numbers to binary and hexadecimal" },
          { id: "cse-sem1-cs101-2", label: "Draw flowcharts for prime check and factorial" },
          { id: "cse-sem1-cs101-3", label: "Review AND, OR, NOT truth tables" }
        ]
      },
      {
        id: "ph101",
        code: "PH101",
        title: "Engineering Physics",
        credits: 4,
        ltp: "3L · 1T · 2P",
        fromClass12: ["Wave Optics (Interference)", "Dual Nature & Photoelectric Effect", "Semiconductor Basics"],
        newInBtech: ["Schrodinger Wave Equation", "Diffraction Gratings & Lasers", "Fiber Optics Attenuation"],
        tip: "In physics labs, always note least count and error calculation—viva questions focus heavily on them.",
        checklist: [
          { id: "cse-sem1-ph101-1", label: "Revise Young's double-slit path difference formula" },
          { id: "cse-sem1-ph101-2", label: "Review de Broglie wavelength and Planck's relation" },
          { id: "cse-sem1-ph101-3", label: "Refresh p-n junction forward & reverse bias" }
        ]
      },
      {
        id: "ee101",
        code: "EE101",
        title: "Basic Electrical Engineering",
        credits: 3,
        ltp: "2L · 1T · 2P",
        fromClass12: ["Ohm's Law & Kirchhoff's Laws", "Alternating Current (RMS/Phasors)", "Electromagnetic Induction"],
        newInBtech: ["Thevenin & Norton Theorems", "Three-Phase AC Circuits", "Transformer Equivalent Model"],
        tip: "Master KVL/KCL sign conventions early so nodal and mesh analysis feel effortless.",
        checklist: [
          { id: "cse-sem1-ee101-1", label: "Solve 3 loop circuits using Kirchhoff's voltage law" },
          { id: "cse-sem1-ee101-2", label: "Review RMS vs peak AC voltage and power factor" },
          { id: "cse-sem1-ee101-3", label: "Refresh complex numbers (rectangular to polar form)" }
        ]
      }
    ],
    "cse-sem2": [
      {
        id: "ma102",
        code: "MA102",
        title: "Engineering Mathematics II",
        credits: 4,
        ltp: "3L · 1T · 0P",
        fromClass12: ["Definite Integrals", "Differential Equations (Order/Degree)", "Probability Basics"],
        newInBtech: ["Double & Triple Integrals", "Laplace Transforms", "Vector Calculus (Grad, Div, Curl)"],
        tip: "Sketch the integration region for every double integral—changing limits becomes twice as easy.",
        checklist: [
          { id: "cse-sem2-ma102-1", label: "Practice integration by parts and substitution" },
          { id: "cse-sem2-ma102-2", label: "Review first-order linear differential equations" },
          { id: "cse-sem2-ma102-3", label: "Refresh dot product and cross product of vectors" }
        ]
      },
      {
        id: "cs102",
        code: "CS102",
        title: "Data Structures & Algorithms Intro",
        credits: 4,
        ltp: "3L · 0T · 2P",
        fromClass12: ["Arrays & Searching Basics", "Logarithms & Exponents", "Modular Functions"],
        newInBtech: ["Linked Lists, Stacks & Queues", "Time Complexity (Big-O)", "Binary Trees & Hashing"],
        tip: "Always check edge cases (empty list, single element) when writing pointer updates in C.",
        checklist: [
          { id: "cse-sem2-cs102-1", label: "Revise dynamic memory allocation (malloc / free)" },
          { id: "cse-sem2-cs102-2", label: "Trace binary search steps on a sorted array" },
          { id: "cse-sem2-cs102-3", label: "Review log base-2 powers up to 2^10" }
        ]
      },
      {
        id: "cy101",
        code: "CY101",
        title: "Engineering Chemistry",
        credits: 3,
        ltp: "3L · 0T · 2P",
        fromClass12: ["Electrochemistry & Nernst Equation", "Polymers & Biomolecules", "Chemical Bonding"],
        newInBtech: ["Molecular Orbital Theory", "Water Hardness & Treatment", "Corrosion Control & Batteries"],
        tip: "Keep a one-page cheat sheet of titration indicators and hardness formulas for lab exams.",
        checklist: [
          { id: "cse-sem2-cy101-1", label: "Review Nernst equation and standard electrode potential" },
          { id: "cse-sem2-cy101-2", label: "Revise addition vs condensation polymerization" },
          { id: "cse-sem2-cy101-3", label: "Refresh molarity and normality titration relations" }
        ]
      },
      {
        id: "me102",
        code: "ME102",
        title: "Engineering Graphics & Design",
        credits: 3,
        ltp: "1L · 0T · 4P",
        fromClass12: ["3D Coordinate Geometry", "Mensuration & Conic Sections", "Scale & Ratio"],
        newInBtech: ["Orthographic Projections", "Isometric Views", "2D CAD Drafting Commands"],
        tip: "Use light construction lines (2H pencil) first and darken final edges last to keep sheets clean.",
        checklist: [
          { id: "cse-sem2-me102-1", label: "Review first-angle vs third-angle symbol convention" },
          { id: "cse-sem2-me102-2", label: "Practice visualizing front, top, and side views of a cube" },
          { id: "cse-sem2-me102-3", label: "Refresh ellipse and parabola definitions" }
        ]
      }
    ],
    "ece-sem1": [
      {
        id: "ma101",
        code: "MA101",
        title: "Engineering Mathematics I",
        credits: 4,
        ltp: "3L · 1T · 0P",
        fromClass12: ["Complex Numbers & Argand Plane", "Differentiation & Maxima/Minima", "Matrices"],
        newInBtech: ["Linear Independence & Rank", "Cayley-Hamilton Theorem", "Multivariable Taylor Series"],
        tip: "Complex algebra is your best friend in ECE—get comfortable switching between rectangular and polar form.",
        checklist: [
          { id: "ece-sem1-ma101-1", label: "Review Euler's formula e^(jθ) = cosθ + j sinθ" },
          { id: "ece-sem1-ma101-2", label: "Practice partial fractions and standard derivatives" },
          { id: "ece-sem1-ma101-3", label: "Brush up Gaussian elimination for 3 equations" }
        ]
      },
      {
        id: "ee101",
        code: "EE101",
        title: "Network Analysis & Basic Electrical",
        credits: 4,
        ltp: "3L · 1T · 2P",
        fromClass12: ["Current Electricity & Bridges", "RC/RL Transient Concepts", "AC Resonance"],
        newInBtech: ["Mesh & Nodal Analysis", "Superposition & Maximum Power", "Two-Port Networks"],
        tip: "Verify polarity (+ / -) on dependent sources twice before writing KVL equations.",
        checklist: [
          { id: "ece-sem1-ee101-1", label: "Solve Wheatstone bridge balance numericals" },
          { id: "ece-sem1-ee101-2", label: "Review capacitive and inductive reactance (Xc, XL)" },
          { id: "ece-sem1-ee101-3", label: "Practice series vs parallel equivalent resistance" }
        ]
      },
      {
        id: "ph101",
        code: "PH101",
        title: "Semiconductor & Optics Physics",
        credits: 4,
        ltp: "3L · 1T · 2P",
        fromClass12: ["Intrinsic & Extrinsic Semiconductors", "Wave Optics", "Gauss's Law & Maxwell Intro"],
        newInBtech: ["Fermi-Dirac Distribution", "Waveguides & Optical Fibers", "Maxwell's Equations in Matter"],
        tip: "Connect energy band diagrams from Class 12 directly to Fermi levels—it makes Electronics 10x clearer.",
        checklist: [
          { id: "ece-sem1-ph101-1", label: "Sketch conduction & valence bands for n-type/p-type" },
          { id: "ece-sem1-ph101-2", label: "Review total internal reflection and critical angle" },
          { id: "ece-sem1-ph101-3", label: "Refresh Gauss's law for electric flux" }
        ]
      },
      {
        id: "cs101",
        code: "CS101",
        title: "Programming in C for Engineers",
        credits: 3,
        ltp: "2L · 0T · 2P",
        fromClass12: ["Logic Gates & Binary Arithmetic", "Basic Algorithms", "Conditional Branching"],
        newInBtech: ["Bitwise Operators in C", "Arrays & Strings", "Pointers for Embedded Prep"],
        tip: "Pay extra attention to bitwise AND/OR/shift operators—you'll use them in microcontrollers later.",
        checklist: [
          { id: "ece-sem1-cs101-1", label: "Practice 8-bit binary addition and 2's complement" },
          { id: "ece-sem1-cs101-2", label: "Trace a nested for-loop pattern on paper" },
          { id: "ece-sem1-cs101-3", label: "Review ASCII codes for digits and letters" }
        ]
      }
    ],
    "ece-sem2": [
      {
        id: "ma102",
        code: "MA102",
        title: "Engineering Mathematics II",
        credits: 4,
        ltp: "3L · 1T · 0P",
        fromClass12: ["Integration Techniques", "Differential Equations", "Vector Algebra"],
        newInBtech: ["Fourier Series", "Laplace & Inverse Laplace", "Divergence & Stokes' Theorems"],
        tip: "Fourier series and Laplace transforms directly power Signals & Systems—don't skip their properties.",
        checklist: [
          { id: "ece-sem2-ma102-1", label: "Review even & odd function integral shortcuts" },
          { id: "ece-sem2-ma102-2", label: "Practice partial fraction decomposition" },
          { id: "ece-sem2-ma102-3", label: "Refresh second-order homogeneous ODE roots" }
        ]
      },
      {
        id: "ec102",
        code: "EC102",
        title: "Basic Electronics & Devices",
        credits: 4,
        ltp: "3L · 0T · 2P",
        fromClass12: ["P-N Junction Diode & Rectifiers", "Zener Voltage Regulator", "Transistor Basics"],
        newInBtech: ["BJT Biasing & Load Lines", "MOSFET Characteristics", "Op-Amp Inverting/Summing Amps"],
        tip: "Always identify the DC operating point (Q-point) first before drawing AC small-signal models.",
        checklist: [
          { id: "ece-sem2-ec102-1", label: "Draw half-wave and full-wave rectifier waveforms" },
          { id: "ece-sem2-ec102-2", label: "Review Zener breakdown voltage stabilization" },
          { id: "ece-sem2-ec102-3", label: "Refresh Ic = β Ib and Ie = Ib + Ic relations" }
        ]
      },
      {
        id: "ec104",
        code: "EC104",
        title: "Digital Logic Design",
        credits: 3,
        ltp: "3L · 0T · 2P",
        fromClass12: ["Logic Gates (NAND/NOR/XOR)", "Boolean Algebra Laws", "Binary-Decimal Conversion"],
        newInBtech: ["Karnaugh Maps (K-Map)", "Adders & Multiplexers", "Flip-Flops & Counters"],
        tip: "Practice 4-variable K-map groupings cleanly—one missed wrap-around pair changes the circuit.",
        checklist: [
          { id: "ece-sem2-ec104-1", label: "Verify De Morgan's laws using truth tables" },
          { id: "ece-sem2-ec104-2", label: "Build AND/OR/NOT using only NAND gates" },
          { id: "ece-sem2-ec104-3", label: "Review Gray code sequence for 3-bit numbers" }
        ]
      },
      {
        id: "cy101",
        code: "CY101",
        title: "Engineering Chemistry & Materials",
        credits: 3,
        ltp: "3L · 0T · 2P",
        fromClass12: ["Electrochemistry", "Conductors & Insulators", "Spectroscopy Intro"],
        newInBtech: ["PCB Etching & Conducting Polymers", "Li-Ion Battery Chemistry", "UV-Vis & IR Spectroscopy"],
        tip: "Link polymer conductivity and battery reactions to real hardware like PCBs and mobile cells.",
        checklist: [
          { id: "ece-sem2-cy101-1", label: "Review oxidation-reduction half-cell reactions" },
          { id: "ece-sem2-cy101-2", label: "Refresh Beer-Lambert law for absorbance" },
          { id: "ece-sem2-cy101-3", label: "Review conjugated double bonds in organic molecules" }
        ]
      }
    ],
    "mech-sem1": [
      {
        id: "ma101",
        code: "MA101",
        title: "Engineering Mathematics I",
        credits: 4,
        ltp: "3L · 1T · 0P",
        fromClass12: ["3D Geometry & Planes", "Differential Calculus", "Matrices"],
        newInBtech: ["Curvature & Evolutes", "Partial Differentiation", "System of Linear Equations"],
        tip: "Relate maxima/minima and curvature directly to beam bending and cam profiles.",
        checklist: [
          { id: "mech-sem1-ma101-1", label: "Review direction cosines of a 3D vector" },
          { id: "mech-sem1-ma101-2", label: "Practice chain rule and implicit differentiation" },
          { id: "mech-sem1-ma101-3", label: "Brush up 3x3 matrix rank and inverse" }
        ]
      },
      {
        id: "me101",
        code: "ME101",
        title: "Engineering Mechanics",
        credits: 4,
        ltp: "3L · 1T · 0P",
        fromClass12: ["Laws of Motion & Friction", "Rotational Dynamics & Torque", "Work, Energy & Power"],
        newInBtech: ["Free Body Diagrams (FBD) & Trusses", "Moment of Inertia (Parallel Axis)", "Virtual Work Principle"],
        tip: "Never write an equilibrium equation without drawing a neat Free Body Diagram with all reaction arrows first.",
        checklist: [
          { id: "mech-sem1-me101-1", label: "Resolve forces into Fx = F cosθ and Fy = F sinθ" },
          { id: "mech-sem1-me101-2", label: "Review static vs kinetic friction (μs vs μk)" },
          { id: "mech-sem1-me101-3", label: "Refresh torque τ = r × F and moment balance" }
        ]
      },
      {
        id: "ph101",
        code: "PH101",
        title: "Engineering Physics",
        credits: 4,
        ltp: "3L · 1T · 2P",
        fromClass12: ["Oscillations & Waves", "Elasticity (Young's Modulus)", "Thermodynamics Intro"],
        newInBtech: ["Damped & Forced Vibrations", "Ultrasonics & NDT Testing", "Acoustic Design of Halls"],
        tip: "Mechanical properties from Class 12 (stress-strain curve) reappear immediately in Workshop and Mechanics.",
        checklist: [
          { id: "mech-sem1-ph101-1", label: "Review SHM equations and spring-mass time period" },
          { id: "mech-sem1-ph101-2", label: "Refresh Young's, Bulk, and Rigidity modulus units" },
          { id: "mech-sem1-ph101-3", label: "Review first law of thermodynamics sign convention" }
        ]
      },
      {
        id: "ee101",
        code: "EE101",
        title: "Basic Electrical Engineering",
        credits: 3,
        ltp: "2L · 1T · 2P",
        fromClass12: ["Magnetic Effects of Current", "AC Circuits", "DC Generators Intro"],
        newInBtech: ["DC & Induction Motors", "Single-Phase Transformers", "Electrical Safety & Earthing"],
        tip: "Focus on motor torque-speed curves and efficiency calculations—they're high-yield in core interviews too.",
        checklist: [
          { id: "mech-sem1-ee101-1", label: "Review Fleming's left-hand and right-hand rules" },
          { id: "mech-sem1-ee101-2", label: "Practice transformer turns & voltage ratio numericals" },
          { id: "mech-sem1-ee101-3", label: "Refresh KVL and KCL for simple DC loops" }
        ]
      }
    ],
    "mech-sem2": [
      {
        id: "ma102",
        code: "MA102",
        title: "Engineering Mathematics II",
        credits: 4,
        ltp: "3L · 1T · 0P",
        fromClass12: ["Integral Calculus", "Differential Equations", "Vectors"],
        newInBtech: ["Area/Volume by Multiple Integrals", "Green's & Divergence Theorems", "Higher-Order ODEs"],
        tip: "Center-of-gravity and fluid flux integrals depend directly on setting up double/triple limits accurately.",
        checklist: [
          { id: "mech-sem2-ma102-1", label: "Review area under curves using definite integrals" },
          { id: "mech-sem2-ma102-2", label: "Practice solving 2nd-order ODEs with constant coefficients" },
          { id: "mech-sem2-ma102-3", label: "Refresh cylindrical & spherical coordinate basics" }
        ]
      },
      {
        id: "me102",
        code: "ME102",
        title: "Engineering Graphics & CAD",
        credits: 3,
        ltp: "1L · 0T · 4P",
        fromClass12: ["Coordinate Geometry", "Solid Shapes & Frustums", "Trigonometric Projections"],
        newInBtech: ["Projections of Planes & Solids", "Sectional Views", "AutoCAD 2D/3D Modeling"],
        tip: "Always label every corner (a, b, c / a', b', c') systematically so projections never get mixed up.",
        checklist: [
          { id: "mech-sem2-me102-1", label: "Sketch front and top views of a cone and prism" },
          { id: "mech-sem2-me102-2", label: "Review 30°-60°-90° and 45° set-square angles" },
          { id: "mech-sem2-me102-3", label: "Refresh true length vs apparent length intuition" }
        ]
      },
      {
        id: "me104",
        code: "ME104",
        title: "Workshop & Manufacturing Practice",
        credits: 3,
        ltp: "1L · 0T · 4P",
        fromClass12: ["States of Matter & Alloys", "Heat Transfer Basics", "Measurement & Vernier Calipers"],
        newInBtech: ["Fitting, Carpentry & Welding", "Lathe Turning Operations", "Sand Casting & Sheet Metal"],
        tip: "Practice reading Vernier caliper and micrometer zero-error—every workshop viva starts there.",
        checklist: [
          { id: "mech-sem2-me104-1", label: "Review Vernier caliper least count calculation" },
          { id: "mech-sem2-me104-2", label: "Refresh ferrous vs non-ferrous metal properties" },
          { id: "mech-sem2-me104-3", label: "Check workshop safety rules (shoes, apron, goggles)" }
        ]
      },
      {
        id: "cy101",
        code: "CY101",
        title: "Engineering Chemistry & Fuels",
        credits: 3,
        ltp: "3L · 0T · 2P",
        fromClass12: ["Thermochemistry", "Metallurgy & Corrosion", "Hydrocarbons & Fuels"],
        newInBtech: ["Calorific Value & Bomb Calorimeter", "Lubricants & Viscosity Index", "Phase Rule (Fe-C Intro)"],
        tip: "Pay attention to rusting electrochemistry and lubricants—they directly support Materials & Thermal labs.",
        checklist: [
          { id: "mech-sem2-cy101-1", label: "Review enthalpy of combustion calculations" },
          { id: "mech-sem2-cy101-2", label: "Refresh galvanization and cathodic protection" },
          { id: "mech-sem2-cy101-3", label: "Review viscosity units and temperature effect" }
        ]
      }
    ]
  }
};
