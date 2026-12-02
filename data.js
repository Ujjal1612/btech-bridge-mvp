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
    "aiml-sem1": [
      {
        id: "ma101",
        code: "MA101",
        title: "Linear Algebra & Calculus for AI",
        credits: 4,
        ltp: "3L · 1T · 0P",
        fromClass12: ["Matrices & Determinants", "Vectors & 3D Geometry", "Differentiation & Chain Rule"],
        newInBtech: ["Vector Spaces & Basis", "Eigenvalues & SVD Intro", "Multivariable Gradients"],
        tip: "Gradients and matrix multiplication are the math backbone of every neural network—practice dot products until automatic.",
        checklist: [
          { id: "aiml-sem1-ma101-1", label: "Practice 3x3 matrix multiplication and transpose rules" },
          { id: "aiml-sem1-ma101-2", label: "Review vector dot product, angle, and projection" },
          { id: "aiml-sem1-ma101-3", label: "Brush up chain rule for composite functions" }
        ]
      },
      {
        id: "ai101",
        code: "AI101",
        title: "Python Programming for AI & Data",
        credits: 4,
        ltp: "3L · 0T · 2P",
        fromClass12: ["Flowcharts & Logic", "Loops & Functions Basics", "Lists & Dictionaries"],
        newInBtech: ["NumPy Vectorized Arrays", "CSV/JSON Data Parsing", "Object-Oriented Python"],
        tip: "Think in arrays instead of nested loops—vectorized NumPy operations make ML code cleaner and 50x faster.",
        checklist: [
          { id: "aiml-sem1-ai101-1", label: "Write functions using lists, tuples, and dictionaries" },
          { id: "aiml-sem1-ai101-2", label: "Trace nested loops and recursion on small inputs" },
          { id: "aiml-sem1-ai101-3", label: "Practice reading and slicing 2D lists (matrices)" }
        ]
      },
      {
        id: "ma103",
        code: "MA103",
        title: "Probability & Statistics Foundations",
        credits: 3,
        ltp: "2L · 1T · 0P",
        fromClass12: ["Conditional Probability & Bayes", "Permutations & Combinations", "Mean & Standard Deviation"],
        newInBtech: ["Random Variables & PDFs", "Gaussian & Binomial Models", "Expectation & Covariance"],
        tip: "Bayes' theorem shows up everywhere in classifiers and predictions—always draw a probability tree first.",
        checklist: [
          { id: "aiml-sem1-ma103-1", label: "Solve 3 conditional probability problems using Bayes' theorem" },
          { id: "aiml-sem1-ma103-2", label: "Compute mean, variance, and standard deviation by hand" },
          { id: "aiml-sem1-ma103-3", label: "Review nCr combinations and binomial expansion" }
        ]
      },
      {
        id: "ph101",
        code: "PH101",
        title: "Engineering Physics & Computing Hardware",
        credits: 4,
        ltp: "3L · 1T · 2P",
        fromClass12: ["Semiconductor Electronics", "Logic Gates & Boolean Algebra", "Wave Optics & Lasers"],
        newInBtech: ["Quantum & Band Theory Basics", "Optical Sensors & Fiber Links", "Hardware Signal Interfacing"],
        tip: "Connect semiconductor switching and sensor physics to how GPUs, cameras, and edge-AI devices actually collect data.",
        checklist: [
          { id: "aiml-sem1-ph101-1", label: "Review p-n junction diode and transistor switching" },
          { id: "aiml-sem1-ph101-2", label: "Verify AND, OR, NOT, XOR truth tables" },
          { id: "aiml-sem1-ph101-3", label: "Brush up photoelectric effect and photon energy" }
        ]
      }
    ],
    "aiml-sem2": [
      {
        id: "ma102",
        code: "MA102",
        title: "Optimization & Differential Calculus",
        credits: 4,
        ltp: "3L · 1T · 0P",
        fromClass12: ["Maxima & Minima", "Definite Integrals", "Differential Equations"],
        newInBtech: ["Partial Derivatives & Jacobians", "Gradient Descent Optimization", "Lagrange Multipliers"],
        tip: "Training an ML model just means finding the minimum of a loss function—Class 12 maxima/minima is literally Step 1.",
        checklist: [
          { id: "aiml-sem2-ma102-1", label: "Find local maxima/minima using first and second derivatives" },
          { id: "aiml-sem2-ma102-2", label: "Practice integration by substitution and parts" },
          { id: "aiml-sem2-ma102-3", label: "Review tangent slope interpretation of derivatives" }
        ]
      },
      {
        id: "ai102",
        code: "AI102",
        title: "Data Structures & Algorithms",
        credits: 4,
        ltp: "3L · 0T · 2P",
        fromClass12: ["Recursion Basics", "Linear & Binary Search", "Logarithms & Exponents"],
        newInBtech: ["Trees, Graphs & BFS/DFS", "Hash Maps & Priority Heaps", "Time Complexity (Big-O)"],
        tip: "Search trees and graph traversal (BFS/DFS) are the foundation of classic AI pathfinding and game agents.",
        checklist: [
          { id: "aiml-sem2-ai102-1", label: "Trace binary search steps on a sorted list" },
          { id: "aiml-sem2-ai102-2", label: "Review stack (LIFO) vs queue (FIFO) behavior" },
          { id: "aiml-sem2-ai102-3", label: "Brush up log base-2 growth vs n^2 growth" }
        ]
      },
      {
        id: "ai104",
        code: "AI104",
        title: "Foundations of AI & Data Literacy",
        credits: 3,
        ltp: "2L · 1T · 2P",
        fromClass12: ["Straight Lines (y = mx + c)", "Scatter Plots & Correlation", "Matrix Dot Products"],
        newInBtech: ["Supervised vs Unsupervised Learning", "Linear Regression & Loss Curves", "Train/Test Split & Overfitting"],
        tip: "Linear regression is just Class 12 line fitting with error minimization—always plot your data before picking a model.",
        checklist: [
          { id: "aiml-sem2-ai104-1", label: "Plot a 5-point dataset and estimate best-fit line y = mx + c" },
          { id: "aiml-sem2-ai104-2", label: "Review positive vs negative correlation intuition" },
          { id: "aiml-sem2-ai104-3", label: "Compute squared error (y - y_hat)^2 for sample points" }
        ]
      },
      {
        id: "cs104",
        code: "CS104",
        title: "Digital Logic & Computer Architecture",
        credits: 3,
        ltp: "3L · 0T · 2P",
        fromClass12: ["Binary & Hex Number Systems", "De Morgan's Laws", "Basic Logic Gates"],
        newInBtech: ["Combinational & Sequential Circuits", "CPU vs GPU Parallelism", "Memory Hierarchy & Cache"],
        tip: "Understanding why GPUs run thousands of parallel matrix ops will make deep learning frameworks click later.",
        checklist: [
          { id: "aiml-sem2-cs104-1", label: "Convert integers between decimal, binary, and hex" },
          { id: "aiml-sem2-cs104-2", label: "Simplify 2 Boolean expressions using De Morgan's laws" },
          { id: "aiml-sem2-cs104-3", label: "Review 2's complement signed binary numbers" }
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
  },
  timetableByTrack: {
    "cse-sem1": [
      { id: "cse1-mon-1", day: "Mon", startTime: "09:00", endTime: "10:00", subject: "Engineering Mathematics I", code: "MA101", type: "L", room: "LH-201" },
      { id: "cse1-mon-2", day: "Mon", startTime: "10:15", endTime: "11:15", subject: "Programming for Problem Solving", code: "CS101", type: "L", room: "LH-201" },
      { id: "cse1-mon-3", day: "Mon", startTime: "14:00", endTime: "16:00", subject: "C Programming Lab", code: "CS101", type: "P", room: "CS-Lab 3" },
      { id: "cse1-tue-1", day: "Tue", startTime: "09:00", endTime: "10:00", subject: "Engineering Physics", code: "PH101", type: "L", room: "LH-104" },
      { id: "cse1-tue-2", day: "Tue", startTime: "10:15", endTime: "11:15", subject: "Engg Math I Tutorial", code: "MA101", type: "T", room: "T-12" },
      { id: "cse1-tue-3", day: "Tue", startTime: "11:30", endTime: "12:30", subject: "Basic Electrical Engineering", code: "EE101", type: "L", room: "LH-104" },
      { id: "cse1-wed-1", day: "Wed", startTime: "09:00", endTime: "10:00", subject: "Engineering Mathematics I", code: "MA101", type: "L", room: "LH-201" },
      { id: "cse1-wed-2", day: "Wed", startTime: "10:15", endTime: "11:15", subject: "Physics Tutorial", code: "PH101", type: "T", room: "T-08" },
      { id: "cse1-wed-3", day: "Wed", startTime: "14:00", endTime: "16:00", subject: "Engineering Physics Lab", code: "PH101", type: "P", room: "Phy-Lab 1" },
      { id: "cse1-thu-1", day: "Thu", startTime: "09:00", endTime: "10:00", subject: "Programming for Problem Solving", code: "CS101", type: "L", room: "LH-201" },
      { id: "cse1-thu-2", day: "Thu", startTime: "11:30", endTime: "12:30", subject: "Basic Electrical Tutorial", code: "EE101", type: "T", room: "T-04" },
      { id: "cse1-thu-3", day: "Thu", startTime: "14:00", endTime: "16:00", subject: "Basic Electrical Lab", code: "EE101", type: "P", room: "EE-Lab 2" },
      { id: "cse1-fri-1", day: "Fri", startTime: "09:00", endTime: "10:00", subject: "Engineering Mathematics I", code: "MA101", type: "L", room: "LH-201" },
      { id: "cse1-fri-2", day: "Fri", startTime: "10:15", endTime: "11:15", subject: "Engineering Physics", code: "PH101", type: "L", room: "LH-104" },
      { id: "cse1-fri-3", day: "Fri", startTime: "11:30", endTime: "12:30", subject: "Programming for Problem Solving", code: "CS101", type: "L", room: "LH-201" },
      { id: "cse1-sat-1", day: "Sat", startTime: "09:30", endTime: "11:00", subject: "Coding Doubt & Mentoring Session", code: "CS101", type: "T", room: "Seminar-1" }
    ],
    "cse-sem2": [
      { id: "cse2-mon-1", day: "Mon", startTime: "09:00", endTime: "10:00", subject: "Engineering Mathematics II", code: "MA102", type: "L", room: "LH-202" },
      { id: "cse2-mon-2", day: "Mon", startTime: "10:15", endTime: "11:15", subject: "Data Structures & Algorithms", code: "CS102", type: "L", room: "LH-202" },
      { id: "cse2-mon-3", day: "Mon", startTime: "14:00", endTime: "16:00", subject: "Data Structures Lab", code: "CS102", type: "P", room: "CS-Lab 1" },
      { id: "cse2-tue-1", day: "Tue", startTime: "09:00", endTime: "10:00", subject: "Engineering Chemistry", code: "CY101", type: "L", room: "LH-105" },
      { id: "cse2-tue-2", day: "Tue", startTime: "10:15", endTime: "11:15", subject: "Engg Math II Tutorial", code: "MA102", type: "T", room: "T-11" },
      { id: "cse2-wed-1", day: "Wed", startTime: "09:00", endTime: "10:00", subject: "Engineering Mathematics II", code: "MA102", type: "L", room: "LH-202" },
      { id: "cse2-wed-2", day: "Wed", startTime: "11:30", endTime: "12:30", subject: "Engineering Graphics & Design", code: "ME102", type: "L", room: "Drawing-H1" },
      { id: "cse2-wed-3", day: "Wed", startTime: "14:00", endTime: "16:00", subject: "Engineering Chemistry Lab", code: "CY101", type: "P", room: "Chem-Lab 1" },
      { id: "cse2-thu-1", day: "Thu", startTime: "09:00", endTime: "10:00", subject: "Data Structures & Algorithms", code: "CS102", type: "L", room: "LH-202" },
      { id: "cse2-thu-2", day: "Thu", startTime: "14:00", endTime: "17:00", subject: "CAD & Engineering Graphics Lab", code: "ME102", type: "P", room: "CAD-Lab 2" },
      { id: "cse2-fri-1", day: "Fri", startTime: "09:00", endTime: "10:00", subject: "Engineering Mathematics II", code: "MA102", type: "L", room: "LH-202" },
      { id: "cse2-fri-2", day: "Fri", startTime: "10:15", endTime: "11:15", subject: "Engineering Chemistry", code: "CY101", type: "L", room: "LH-105" },
      { id: "cse2-sat-1", day: "Sat", startTime: "10:00", endTime: "11:30", subject: "DSA Problem Solving Tutorial", code: "CS102", type: "T", room: "T-05" }
    ],
    "aiml-sem1": [
      { id: "aiml1-mon-1", day: "Mon", startTime: "09:00", endTime: "10:00", subject: "Linear Algebra & Calculus for AI", code: "MA101", type: "L", room: "AI-LH 101" },
      { id: "aiml1-mon-2", day: "Mon", startTime: "10:15", endTime: "11:15", subject: "Python Programming for AI & Data", code: "AI101", type: "L", room: "AI-LH 101" },
      { id: "aiml1-mon-3", day: "Mon", startTime: "14:00", endTime: "16:00", subject: "Python & NumPy Lab", code: "AI101", type: "P", room: "AI-Lab 1" },
      { id: "aiml1-tue-1", day: "Tue", startTime: "09:00", endTime: "10:00", subject: "Probability & Statistics Foundations", code: "MA103", type: "L", room: "AI-LH 102" },
      { id: "aiml1-tue-2", day: "Tue", startTime: "10:15", endTime: "11:15", subject: "Linear Algebra Tutorial", code: "MA101", type: "T", room: "T-09" },
      { id: "aiml1-tue-3", day: "Tue", startTime: "11:30", endTime: "12:30", subject: "Engg Physics & Computing Hardware", code: "PH101", type: "L", room: "LH-108" },
      { id: "aiml1-wed-1", day: "Wed", startTime: "09:00", endTime: "10:00", subject: "Linear Algebra & Calculus for AI", code: "MA101", type: "L", room: "AI-LH 101" },
      { id: "aiml1-wed-2", day: "Wed", startTime: "10:15", endTime: "11:15", subject: "Probability Tutorial", code: "MA103", type: "T", room: "T-09" },
      { id: "aiml1-wed-3", day: "Wed", startTime: "14:00", endTime: "16:00", subject: "Hardware & Sensors Physics Lab", code: "PH101", type: "P", room: "Phy-Lab 2" },
      { id: "aiml1-thu-1", day: "Thu", startTime: "09:00", endTime: "10:00", subject: "Python Programming for AI & Data", code: "AI101", type: "L", room: "AI-LH 101" },
      { id: "aiml1-thu-2", day: "Thu", startTime: "11:30", endTime: "12:30", subject: "Engg Physics & Computing Hardware", code: "PH101", type: "L", room: "LH-108" },
      { id: "aiml1-thu-3", day: "Thu", startTime: "14:00", endTime: "16:00", subject: "Python Data Analysis Lab", code: "AI101", type: "P", room: "AI-Lab 1" },
      { id: "aiml1-fri-1", day: "Fri", startTime: "09:00", endTime: "10:00", subject: "Linear Algebra & Calculus for AI", code: "MA101", type: "L", room: "AI-LH 101" },
      { id: "aiml1-fri-2", day: "Fri", startTime: "10:15", endTime: "11:15", subject: "Probability & Statistics Foundations", code: "MA103", type: "L", room: "AI-LH 102" },
      { id: "aiml1-fri-3", day: "Fri", startTime: "11:30", endTime: "12:30", subject: "Physics Hardware Tutorial", code: "PH101", type: "T", room: "T-06" },
      { id: "aiml1-sat-1", day: "Sat", startTime: "09:30", endTime: "11:00", subject: "AI Club & Python Mini-Project Clinic", code: "AI101", type: "T", room: "AI-Studio" }
    ],
    "aiml-sem2": [
      { id: "aiml2-mon-1", day: "Mon", startTime: "09:00", endTime: "10:00", subject: "Optimization & Differential Calculus", code: "MA102", type: "L", room: "AI-LH 201" },
      { id: "aiml2-mon-2", day: "Mon", startTime: "10:15", endTime: "11:15", subject: "Data Structures & Algorithms", code: "AI102", type: "L", room: "AI-LH 201" },
      { id: "aiml2-mon-3", day: "Mon", startTime: "14:00", endTime: "16:00", subject: "DSA Lab (Trees & Graphs)", code: "AI102", type: "P", room: "AI-Lab 2" },
      { id: "aiml2-tue-1", day: "Tue", startTime: "09:00", endTime: "10:00", subject: "Foundations of AI & Data Literacy", code: "AI104", type: "L", room: "AI-LH 202" },
      { id: "aiml2-tue-2", day: "Tue", startTime: "10:15", endTime: "11:15", subject: "Optimization Tutorial", code: "MA102", type: "T", room: "T-10" },
      { id: "aiml2-wed-1", day: "Wed", startTime: "09:00", endTime: "10:00", subject: "Digital Logic & Computer Architecture", code: "CS104", type: "L", room: "LH-205" },
      { id: "aiml2-wed-2", day: "Wed", startTime: "11:30", endTime: "12:30", subject: "AI & Data Literacy Tutorial", code: "AI104", type: "T", room: "T-10" },
      { id: "aiml2-wed-3", day: "Wed", startTime: "14:00", endTime: "16:00", subject: "ML Foundations Lab", code: "AI104", type: "P", room: "AI-Lab 1" },
      { id: "aiml2-thu-1", day: "Thu", startTime: "09:00", endTime: "10:00", subject: "Optimization & Differential Calculus", code: "MA102", type: "L", room: "AI-LH 201" },
      { id: "aiml2-thu-2", day: "Thu", startTime: "14:00", endTime: "16:00", subject: "Digital Logic Simulation Lab", code: "CS104", type: "P", room: "Hardware-Lab" },
      { id: "aiml2-fri-1", day: "Fri", startTime: "09:00", endTime: "10:00", subject: "Data Structures & Algorithms", code: "AI102", type: "L", room: "AI-LH 201" },
      { id: "aiml2-fri-2", day: "Fri", startTime: "10:15", endTime: "11:15", subject: "Foundations of AI & Data Literacy", code: "AI104", type: "L", room: "AI-LH 202" },
      { id: "aiml2-sat-1", day: "Sat", startTime: "10:00", endTime: "11:30", subject: "Gradient Descent & Regression Workshop", code: "AI104", type: "T", room: "AI-Studio" }
    ],
    "ece-sem1": [
      { id: "ece1-mon-1", day: "Mon", startTime: "09:00", endTime: "10:00", subject: "Engineering Mathematics I", code: "MA101", type: "L", room: "EC-LH 101" },
      { id: "ece1-mon-2", day: "Mon", startTime: "10:15", endTime: "11:15", subject: "Network Analysis & Basic Electrical", code: "EE101", type: "L", room: "EC-LH 101" },
      { id: "ece1-mon-3", day: "Mon", startTime: "14:00", endTime: "16:00", subject: "Electrical Circuits Lab", code: "EE101", type: "P", room: "EC-Lab 1" },
      { id: "ece1-tue-1", day: "Tue", startTime: "09:00", endTime: "10:00", subject: "Semiconductor & Optics Physics", code: "PH101", type: "L", room: "LH-106" },
      { id: "ece1-tue-2", day: "Tue", startTime: "10:15", endTime: "11:15", subject: "Network Analysis Tutorial", code: "EE101", type: "T", room: "T-03" },
      { id: "ece1-wed-1", day: "Wed", startTime: "09:00", endTime: "10:00", subject: "Engineering Mathematics I", code: "MA101", type: "L", room: "EC-LH 101" },
      { id: "ece1-wed-2", day: "Wed", startTime: "11:30", endTime: "12:30", subject: "Programming in C for Engineers", code: "CS101", type: "L", room: "LH-203" },
      { id: "ece1-wed-3", day: "Wed", startTime: "14:00", endTime: "16:00", subject: "C Programming Lab", code: "CS101", type: "P", room: "CS-Lab 2" },
      { id: "ece1-thu-1", day: "Thu", startTime: "09:00", endTime: "10:00", subject: "Semiconductor & Optics Physics", code: "PH101", type: "L", room: "LH-106" },
      { id: "ece1-thu-2", day: "Thu", startTime: "14:00", endTime: "16:00", subject: "Optics & Semiconductor Lab", code: "PH101", type: "P", room: "Phy-Lab 3" },
      { id: "ece1-fri-1", day: "Fri", startTime: "09:00", endTime: "10:00", subject: "Network Analysis & Basic Electrical", code: "EE101", type: "L", room: "EC-LH 101" },
      { id: "ece1-fri-2", day: "Fri", startTime: "10:15", endTime: "11:15", subject: "Engg Math I Tutorial", code: "MA101", type: "T", room: "T-03" },
      { id: "ece1-sat-1", day: "Sat", startTime: "09:30", endTime: "11:00", subject: "Breadboard & Multimeter Practice", code: "EE101", type: "T", room: "EC-Lab 1" }
    ],
    "ece-sem2": [
      { id: "ece2-mon-1", day: "Mon", startTime: "09:00", endTime: "10:00", subject: "Engineering Mathematics II", code: "MA102", type: "L", room: "EC-LH 201" },
      { id: "ece2-mon-2", day: "Mon", startTime: "10:15", endTime: "11:15", subject: "Basic Electronics & Devices", code: "EC102", type: "L", room: "EC-LH 201" },
      { id: "ece2-mon-3", day: "Mon", startTime: "14:00", endTime: "16:00", subject: "Analog Devices Lab", code: "EC102", type: "P", room: "EC-Lab 2" },
      { id: "ece2-tue-1", day: "Tue", startTime: "09:00", endTime: "10:00", subject: "Digital Logic Design", code: "EC104", type: "L", room: "EC-LH 202" },
      { id: "ece2-tue-2", day: "Tue", startTime: "10:15", endTime: "11:15", subject: "Engg Math II Tutorial", code: "MA102", type: "T", room: "T-07" },
      { id: "ece2-wed-1", day: "Wed", startTime: "09:00", endTime: "10:00", subject: "Engineering Chemistry & Materials", code: "CY101", type: "L", room: "LH-105" },
      { id: "ece2-wed-2", day: "Wed", startTime: "14:00", endTime: "16:00", subject: "Digital Logic Gates Lab", code: "EC104", type: "P", room: "Digital-Lab" },
      { id: "ece2-thu-1", day: "Thu", startTime: "09:00", endTime: "10:00", subject: "Basic Electronics & Devices", code: "EC102", type: "L", room: "EC-LH 201" },
      { id: "ece2-thu-2", day: "Thu", startTime: "14:00", endTime: "16:00", subject: "Chemistry Materials Lab", code: "CY101", type: "P", room: "Chem-Lab 2" },
      { id: "ece2-fri-1", day: "Fri", startTime: "09:00", endTime: "10:00", subject: "Digital Logic Design", code: "EC104", type: "L", room: "EC-LH 202" },
      { id: "ece2-fri-2", day: "Fri", startTime: "10:15", endTime: "11:15", subject: "Engineering Mathematics II", code: "MA102", type: "L", room: "EC-LH 201" },
      { id: "ece2-sat-1", day: "Sat", startTime: "10:00", endTime: "11:30", subject: "K-Map & Circuit Debugging Tutorial", code: "EC104", type: "T", room: "T-07" }
    ],
    "mech-sem1": [
      { id: "mech1-mon-1", day: "Mon", startTime: "09:00", endTime: "10:00", subject: "Engineering Mathematics I", code: "MA101", type: "L", room: "ME-LH 101" },
      { id: "mech1-mon-2", day: "Mon", startTime: "10:15", endTime: "11:15", subject: "Engineering Mechanics", code: "ME101", type: "L", room: "ME-LH 101" },
      { id: "mech1-tue-1", day: "Tue", startTime: "09:00", endTime: "10:00", subject: "Engineering Physics", code: "PH101", type: "L", room: "LH-104" },
      { id: "mech1-tue-2", day: "Tue", startTime: "10:15", endTime: "11:15", subject: "Engineering Mechanics Tutorial", code: "ME101", type: "T", room: "T-14" },
      { id: "mech1-tue-3", day: "Tue", startTime: "14:00", endTime: "16:00", subject: "Applied Physics Lab", code: "PH101", type: "P", room: "Phy-Lab 1" },
      { id: "mech1-wed-1", day: "Wed", startTime: "09:00", endTime: "10:00", subject: "Engineering Mathematics I", code: "MA101", type: "L", room: "ME-LH 101" },
      { id: "mech1-wed-2", day: "Wed", startTime: "11:30", endTime: "12:30", subject: "Basic Electrical Engineering", code: "EE101", type: "L", room: "LH-109" },
      { id: "mech1-thu-1", day: "Thu", startTime: "09:00", endTime: "10:00", subject: "Engineering Mechanics", code: "ME101", type: "L", room: "ME-LH 101" },
      { id: "mech1-thu-2", day: "Thu", startTime: "14:00", endTime: "16:00", subject: "Electrical Machines Lab", code: "EE101", type: "P", room: "EE-Lab 1" },
      { id: "mech1-fri-1", day: "Fri", startTime: "09:00", endTime: "10:00", subject: "Engineering Mathematics I", code: "MA101", type: "L", room: "ME-LH 101" },
      { id: "mech1-fri-2", day: "Fri", startTime: "10:15", endTime: "11:15", subject: "Engg Math I Tutorial", code: "MA101", type: "T", room: "T-14" },
      { id: "mech1-sat-1", day: "Sat", startTime: "09:30", endTime: "11:00", subject: "Free Body Diagram Problem Clinic", code: "ME101", type: "T", room: "T-14" }
    ],
    "mech-sem2": [
      { id: "mech2-mon-1", day: "Mon", startTime: "09:00", endTime: "10:00", subject: "Engineering Mathematics II", code: "MA102", type: "L", room: "ME-LH 201" },
      { id: "mech2-mon-2", day: "Mon", startTime: "10:15", endTime: "11:15", subject: "Engineering Graphics & CAD", code: "ME102", type: "L", room: "Drawing-H2" },
      { id: "mech2-mon-3", day: "Mon", startTime: "14:00", endTime: "17:00", subject: "CAD & Projection Lab", code: "ME102", type: "P", room: "CAD-Lab 1" },
      { id: "mech2-tue-1", day: "Tue", startTime: "09:00", endTime: "10:00", subject: "Engineering Chemistry & Fuels", code: "CY101", type: "L", room: "LH-105" },
      { id: "mech2-tue-2", day: "Tue", startTime: "10:15", endTime: "11:15", subject: "Engg Math II Tutorial", code: "MA102", type: "T", room: "T-15" },
      { id: "mech2-wed-1", day: "Wed", startTime: "09:00", endTime: "10:00", subject: "Workshop & Manufacturing Practice", code: "ME104", type: "L", room: "Workshop-LH" },
      { id: "mech2-wed-2", day: "Wed", startTime: "14:00", endTime: "17:00", subject: "Fitting, Welding & Lathe Lab", code: "ME104", type: "P", room: "Central Workshop" },
      { id: "mech2-thu-1", day: "Thu", startTime: "09:00", endTime: "10:00", subject: "Engineering Mathematics II", code: "MA102", type: "L", room: "ME-LH 201" },
      { id: "mech2-thu-2", day: "Thu", startTime: "14:00", endTime: "16:00", subject: "Fuels & Lubricants Lab", code: "CY101", type: "P", room: "Chem-Lab 2" },
      { id: "mech2-fri-1", day: "Fri", startTime: "09:00", endTime: "10:00", subject: "Engineering Chemistry & Fuels", code: "CY101", type: "L", room: "LH-105" },
      { id: "mech2-fri-2", day: "Fri", startTime: "10:15", endTime: "11:15", subject: "Engineering Graphics Tutorial", code: "ME102", type: "T", room: "Drawing-H2" },
      { id: "mech2-sat-1", day: "Sat", startTime: "09:30", endTime: "11:00", subject: "Vernier & Micrometer Practice", code: "ME104", type: "T", room: "Central Workshop" }
    ]
  }
};
