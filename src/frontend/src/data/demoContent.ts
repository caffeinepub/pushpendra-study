import { ContentType, Medium } from "../backend";
import type { Chapter } from "../backend";

export const DEMO_CHAPTERS: Chapter[] = [
  // Class 6 Maths - English
  {
    id: BigInt(1),
    name: "Knowing Our Numbers",
    subject: "Maths",
    class: BigInt(6),
    medium: Medium.english,
    contentType: ContentType.notes,
    content: `**Chapter 1: Knowing Our Numbers**

Numbers are an essential part of our daily lives. In this chapter, we explore the fascinating world of numbers — from counting to comparing large numbers.

**Large Numbers**
We use numbers every day — to count objects, measure distances, and understand data. A number like 1,00,000 is called one lakh. 10,00,000 is ten lakhs, also written as 1,000,000 (one million).

**Indian vs International System**
- Indian System: 1, 10, 100, 1,000, 10,000, 1,00,000, 10,00,000
- International System: 1, 10, 100, 1,000, 10,000, 1,00,000, 1,000,000

**Comparing Numbers**
To compare two numbers:
1. A number with more digits is always greater.
2. If digits are equal, compare from the leftmost digit.

**Estimation**
Rounding off numbers helps in quick estimation:
- Round to nearest 10: Look at the units digit
- Round to nearest 100: Look at the tens digit
- Round to nearest 1000: Look at the hundreds digit

**Roman Numerals**
I=1, V=5, X=10, L=50, C=100, D=500, M=1000
Rule: If a smaller value precedes a larger value, subtract it. e.g., IV = 4, IX = 9`,
    teacher: "NCERT",
    videoUrl: "",
  },
  {
    id: BigInt(2),
    name: "Whole Numbers",
    subject: "Maths",
    class: BigInt(6),
    medium: Medium.english,
    contentType: ContentType.notes,
    content: `**Chapter 2: Whole Numbers**

Whole numbers are the set of natural numbers including zero: 0, 1, 2, 3, 4, ...

**Number Line**
A number line is a straight line with numbers placed at equal intervals. Whole numbers can be represented on a number line starting from 0.

**Properties of Whole Numbers**
1. **Closure Property**: Sum of two whole numbers is always a whole number.
2. **Commutative Property**: a + b = b + a
3. **Associative Property**: (a + b) + c = a + (b + c)
4. **Distributive Property**: a × (b + c) = a×b + a×c
5. **Identity Element**: 0 is the additive identity (a + 0 = a)

**Patterns in Whole Numbers**
Numbers can form interesting patterns — triangular numbers, square numbers, and rectangular numbers can all be visualised using dots arranged in shapes.`,
    teacher: "NCERT",
    videoUrl: "",
  },
  {
    id: BigInt(3),
    name: "Playing with Numbers",
    subject: "Maths",
    class: BigInt(6),
    medium: Medium.english,
    contentType: ContentType.notes,
    content: `**Chapter 3: Playing with Numbers**

Numbers have special properties that make arithmetic interesting and useful.

**Factors and Multiples**
- A factor of a number divides it exactly. E.g., factors of 12 = 1, 2, 3, 4, 6, 12
- A multiple is obtained by multiplying. E.g., multiples of 5 = 5, 10, 15, 20...

**Prime and Composite Numbers**
- **Prime**: Has exactly 2 factors — 1 and itself. E.g., 2, 3, 5, 7, 11
- **Composite**: Has more than 2 factors. E.g., 4, 6, 8, 9
- 1 is neither prime nor composite.

**Tests of Divisibility**
- By 2: Last digit is 0, 2, 4, 6, or 8
- By 3: Sum of digits is divisible by 3
- By 5: Last digit is 0 or 5
- By 9: Sum of digits is divisible by 9
- By 10: Last digit is 0

**HCF and LCM**
- HCF (Highest Common Factor): Greatest number dividing both
- LCM (Lowest Common Multiple): Smallest multiple of both
- HCF × LCM = Product of two numbers`,
    teacher: "NCERT",
    videoUrl: "",
  },
  {
    id: BigInt(4),
    name: "Basic Geometrical Ideas",
    subject: "Maths",
    class: BigInt(6),
    medium: Medium.english,
    contentType: ContentType.notes,
    content: `**Chapter 4: Basic Geometrical Ideas**

Geometry is the branch of mathematics that deals with shapes, sizes, positions, and properties of figures.

**Basic Terms**
- **Point**: A location in space, represented by a dot (A, B, C)
- **Line**: A straight path extending in both directions infinitely
- **Line Segment**: Part of a line with two endpoints
- **Ray**: Part of a line with one endpoint, extending infinitely in one direction

**Angles**
- Acute Angle: Less than 90°
- Right Angle: Exactly 90°
- Obtuse Angle: Between 90° and 180°
- Straight Angle: Exactly 180°
- Reflex Angle: Between 180° and 360°

**Polygons**
- Triangle: 3 sides
- Quadrilateral: 4 sides
- Pentagon: 5 sides
- Hexagon: 6 sides

**Circles**
A circle is a set of all points at equal distance from a center point. The radius is the distance from center to the circle, and diameter = 2 × radius.`,
    teacher: "NCERT",
    videoUrl: "",
  },
  {
    id: BigInt(5),
    name: "Understanding Elementary Shapes",
    subject: "Maths",
    class: BigInt(6),
    medium: Medium.english,
    contentType: ContentType.notes,
    content: `**Chapter 5: Understanding Elementary Shapes**

We see shapes everywhere — in buildings, nature, and objects. Understanding these shapes helps us in geometry and everyday life.

**Measuring Line Segments**
Use a ruler to measure the length of a line segment. The unit is typically cm or mm.

**Types of Triangles**
By sides:
- Equilateral: All three sides equal
- Isosceles: Two sides equal
- Scalene: All sides different

By angles:
- Acute Triangle: All angles less than 90°
- Right Triangle: One angle = 90°
- Obtuse Triangle: One angle more than 90°

**Quadrilaterals**
- Square: All sides equal, all angles 90°
- Rectangle: Opposite sides equal, all angles 90°
- Parallelogram: Opposite sides parallel and equal
- Rhombus: All sides equal, opposite sides parallel
- Trapezium: One pair of parallel sides

**3D Shapes**
Cube, Cuboid, Cylinder, Cone, Sphere, Pyramid — each has faces, edges, and vertices.`,
    teacher: "NCERT",
    videoUrl: "",
  },
  // Class 10 Science - English
  {
    id: BigInt(6),
    name: "Chemical Reactions and Equations",
    subject: "Science",
    class: BigInt(10),
    medium: Medium.english,
    contentType: ContentType.notes,
    content: `**Chapter 1: Chemical Reactions and Equations**

A chemical reaction is a process in which one or more substances (reactants) are converted into different substances (products).

**Writing Chemical Equations**
Reactants → Products
Example: 2H₂ + O₂ → 2H₂O (Word equation: Hydrogen + Oxygen → Water)

**Balancing Chemical Equations**
Law of Conservation of Mass states that mass is neither created nor destroyed. Hence equations must be balanced:
- Count atoms on each side
- Adjust coefficients (not subscripts)

**Types of Chemical Reactions**
1. **Combination**: A + B → AB
2. **Decomposition**: AB → A + B
3. **Displacement**: A + BC → AC + B
4. **Double Displacement**: AB + CD → AD + CB
5. **Redox (Oxidation-Reduction)**: Involves transfer of electrons

**Oxidation and Reduction**
- Oxidation: Loss of electrons / gain of oxygen
- Reduction: Gain of electrons / loss of oxygen
- Oxidising agent: Causes oxidation in others
- Reducing agent: Causes reduction in others`,
    teacher: "NCERT",
    videoUrl: "",
  },
  {
    id: BigInt(7),
    name: "Acids, Bases and Salts",
    subject: "Science",
    class: BigInt(10),
    medium: Medium.english,
    contentType: ContentType.notes,
    content: `**Chapter 2: Acids, Bases and Salts**

Acids and bases are essential chemical compounds that affect our daily life.

**Acids**
Acids have a sour taste and turn blue litmus red. They release H⁺ ions in water.
- Strong Acids: HCl, H₂SO₄, HNO₃
- Weak Acids: CH₃COOH (acetic acid), H₂CO₃

**Bases**
Bases have a bitter taste and soapy feel. They turn red litmus blue. They release OH⁻ ions.
- Strong Bases: NaOH, KOH, Ca(OH)₂
- Weak Bases: NH₄OH

**pH Scale**
- pH 0-7: Acidic (lower = more acidic)
- pH 7: Neutral
- pH 7-14: Basic (higher = more basic)
- Human blood: pH 7.35–7.45

**Salts**
Formed when acid + base react (neutralisation):
HCl + NaOH → NaCl + H₂O

Common salts:
- NaCl: Common salt (table salt)
- NaHCO₃: Baking soda
- Na₂CO₃: Washing soda
- CaOCl₂: Bleaching powder`,
    teacher: "NCERT",
    videoUrl: "",
  },
  {
    id: BigInt(8),
    name: "Metals and Non-metals",
    subject: "Science",
    class: BigInt(10),
    medium: Medium.english,
    contentType: ContentType.notes,
    content: `**Chapter 3: Metals and Non-metals**

Elements are classified as metals, non-metals, and metalloids based on their properties.

**Physical Properties of Metals**
- Lustrous (shiny)
- Hard and malleable
- Good conductors of heat and electricity
- Sonorous (produce sound when struck)
- High melting and boiling points (except Hg, Cs, Ga)

**Chemical Properties of Metals**
- React with oxygen: Metal + O₂ → Metal oxide (basic)
- React with water: Metal + H₂O → Metal hydroxide + H₂
- React with dilute acids: Metal + Acid → Salt + H₂

**Reactivity Series**
K > Na > Ca > Mg > Al > Zn > Fe > Pb > H > Cu > Ag > Au

**Non-metals**
Dull, brittle, poor conductors (except graphite). Include: C, S, P, O₂, N₂, H₂, Cl₂

**Ionic Bond Formation**
Metals lose electrons → cations
Non-metals gain electrons → anions
Electrostatic attraction forms ionic bond`,
    teacher: "NCERT",
    videoUrl: "",
  },
  {
    id: BigInt(9),
    name: "Carbon and Its Compounds",
    subject: "Science",
    class: BigInt(10),
    medium: Medium.english,
    contentType: ContentType.notes,
    content: `**Chapter 4: Carbon and Its Compounds**

Carbon is a unique element that forms the basis of all living organisms.

**Bonding in Carbon**
Carbon has valency 4 and forms covalent bonds. It can bond with:
- Other carbon atoms (self-linkage / catenation)
- Hydrogen, Oxygen, Nitrogen, Sulphur, Chlorine

**Hydrocarbons**
- Alkanes (saturated): CₙH₂ₙ₊₂ — Methane (CH₄), Ethane (C₂H₆)
- Alkenes (one double bond): CₙH₂ₙ — Ethene (C₂H₄)
- Alkynes (one triple bond): CₙH₂ₙ₋₂ — Ethyne (C₂H₂)

**Functional Groups**
- Alcohol: –OH
- Aldehyde: –CHO
- Ketone: C=O
- Carboxylic Acid: –COOH

**Important Carbon Compounds**
- Ethanol (C₂H₅OH): Alcohol in beverages, antiseptic
- Ethanoic Acid (CH₃COOH): Vinegar, acetic acid
- Soaps: Sodium/Potassium salts of fatty acids
- Detergents: Sodium salts of sulphonic acids`,
    teacher: "NCERT",
    videoUrl: "",
  },
  // Solutions demo
  {
    id: BigInt(10),
    name: "Knowing Our Numbers",
    subject: "Maths",
    class: BigInt(6),
    medium: Medium.english,
    contentType: ContentType.solutions,
    content: `Q1: What is the largest 4-digit number?
Ans: The largest 4-digit number is 9999. It has the digit 9 in thousands, hundreds, tens, and units place.

Q2: How many 3-digit numbers are there in all?
Ans: The smallest 3-digit number is 100 and the largest is 999. So there are 999 – 100 + 1 = 900 three-digit numbers.

Q3: Write 35,793 in expanded form.
Ans: 35,793 = 30,000 + 5,000 + 700 + 90 + 3
= 3 × 10,000 + 5 × 1,000 + 7 × 100 + 9 × 10 + 3 × 1

Q4: Round off 5,347 to the nearest hundred.
Ans: Look at the tens digit: 4 (less than 5), so round down. 5,347 ≈ 5,300

Q5: Write XLVII in Hindu-Arabic numerals.
Ans: XLVII = XL + VII = 40 + 7 = 47`,
    teacher: "NCERT",
    videoUrl: "",
  },
  // Video demo
  {
    id: BigInt(11),
    name: "Introduction to Numbers",
    subject: "Maths",
    class: BigInt(6),
    medium: Medium.english,
    contentType: ContentType.video,
    content:
      "Learn about large numbers, comparing, and estimation with interactive examples.",
    teacher: "Pushpendra Sir",
    videoUrl: "https://www.youtube.com/watch?v=kzLnSqRmNDA",
  },
  {
    id: BigInt(12),
    name: "Chemical Reactions Explained",
    subject: "Science",
    class: BigInt(10),
    medium: Medium.english,
    contentType: ContentType.video,
    content:
      "Understand chemical reactions, types, and equations with clear explanations and examples.",
    teacher: "Priya Ma'am",
    videoUrl: "https://www.youtube.com/watch?v=RH7J1hYDJR0",
  },
  // Sample papers
  {
    id: BigInt(13),
    name: "Class 10 Science Sample Paper 2024",
    subject: "Science",
    class: BigInt(10),
    medium: Medium.english,
    contentType: ContentType.sample_paper,
    content: `**SCIENCE (Theory) — Sample Question Paper**
**Class X | Time: 3 Hours | Maximum Marks: 80**

---
**Section A — Multiple Choice Questions (1 mark each)**

1. Which of the following is a physical change?
   a) Burning of wood
   b) Rusting of iron
   c) Melting of ice
   d) Cooking of food
   **Ans: c) Melting of ice**

2. The pH of a neutral solution is:
   a) 0    b) 7    c) 14    d) 1
   **Ans: b) 7**

3. Which metal is stored under kerosene?
   a) Gold    b) Sodium    c) Iron    d) Copper
   **Ans: b) Sodium**

---
**Section B — Short Answer Questions (2 marks each)**

4. Define displacement reaction. Give one example.
   **Ans:** A reaction in which a more reactive element displaces a less reactive element from its compound. 
   Example: Fe + CuSO₄ → FeSO₄ + Cu

5. What is the difference between oxidation and reduction?
   **Ans:** Oxidation is the loss of electrons or gain of oxygen. Reduction is the gain of electrons or loss of oxygen. They always occur simultaneously.

---
**Section C — Long Answer Questions (5 marks each)**

6. What are the physical and chemical properties of metals? Give examples.
   **Ans:** Physical properties: Lustrous, malleable, ductile, good conductors of heat and electricity, high melting point.
   Chemical properties: React with oxygen to form oxides (2Mg + O₂ → 2MgO), react with dilute acids to give hydrogen gas (Zn + H₂SO₄ → ZnSO₄ + H₂).`,
    teacher: "NCERT",
    videoUrl: "",
  },

  // === Class 9 Science - Hindi Medium - VIDEO ===
  // Chemistry (Rasayan Vigyan)
  {
    id: BigInt(200),
    name: "Chapter 1: Hamare Aas-Paas ke Padarth",
    subject: "Science",
    class: BigInt(9),
    medium: Medium.hindi,
    contentType: ContentType.video,
    content:
      "रसायन विज्ञान | पदार्थ और उसके गुणधर्म - ठोस, द्रव और गैस के बारे में जानें। NCERT Class 9 Hindi Medium",
    teacher: "NCERT (Hindi)",
    videoUrl: "https://www.youtube.com/watch?v=9bM1KnBRBOI",
  },
  {
    id: BigInt(201),
    name: "Chapter 2: Kya Hamare Aas-Paas ke Padarth Shuddh Hain?",
    subject: "Science",
    class: BigInt(9),
    medium: Medium.hindi,
    contentType: ContentType.video,
    content:
      "रसायन विज्ञान | शुद्ध पदार्थ और मिश्रण - तत्व, यौगिक और मिश्रण के बारे में जानें। NCERT Class 9 Hindi Medium",
    teacher: "NCERT (Hindi)",
    videoUrl: "https://www.youtube.com/watch?v=u0WvXRxCmBo",
  },
  {
    id: BigInt(202),
    name: "Chapter 3: Paramanu evam Anu",
    subject: "Science",
    class: BigInt(9),
    medium: Medium.hindi,
    contentType: ContentType.video,
    content:
      "रसायन विज्ञान | परमाणु एवं अणु - परमाणु, अणु और उनके सूत्र। NCERT Class 9 Hindi Medium",
    teacher: "NCERT (Hindi)",
    videoUrl: "https://www.youtube.com/watch?v=X3YBtFcGmTY",
  },
  {
    id: BigInt(203),
    name: "Chapter 4: Paramanu ki Sanrachna",
    subject: "Science",
    class: BigInt(9),
    medium: Medium.hindi,
    contentType: ContentType.video,
    content:
      "रसायन विज्ञान | परमाणु की संरचना - इलेक्ट्रॉन, प्रोटॉन और न्यूट्रॉन। NCERT Class 9 Hindi Medium",
    teacher: "NCERT (Hindi)",
    videoUrl: "https://www.youtube.com/watch?v=6Wa9PFZ3aDE",
  },
  // Biology (Jiv Vigyan)
  {
    id: BigInt(204),
    name: "Chapter 5: Jivan ki Maulik Ikai",
    subject: "Science",
    class: BigInt(9),
    medium: Medium.hindi,
    contentType: ContentType.video,
    content:
      "जीव विज्ञान | जीवन की मौलिक इकाई - कोशिका संरचना और कार्य। NCERT Class 9 Hindi Medium",
    teacher: "NCERT (Hindi)",
    videoUrl: "https://www.youtube.com/watch?v=VulxTjFG3tQ",
  },
  {
    id: BigInt(205),
    name: "Chapter 6: Utak (Tissues)",
    subject: "Science",
    class: BigInt(9),
    medium: Medium.hindi,
    contentType: ContentType.video,
    content:
      "जीव विज्ञान | ऊतक - पादप ऊतक और जंतु ऊतक के प्रकार। NCERT Class 9 Hindi Medium",
    teacher: "NCERT (Hindi)",
    videoUrl: "https://www.youtube.com/watch?v=k1Ut4bj0Dqk",
  },
  {
    id: BigInt(206),
    name: "Chapter 12: Khadya Sansadhano mein Sudhaar",
    subject: "Science",
    class: BigInt(9),
    medium: Medium.hindi,
    contentType: ContentType.video,
    content:
      "जीव विज्ञान | खाद्य संसाधनों में सुधार - फसल उत्पादन और पशु पालन। NCERT Class 9 Hindi Medium",
    teacher: "NCERT (Hindi)",
    videoUrl: "https://www.youtube.com/watch?v=TRf2D5K-VKg",
  },
  // Physics (Bhautik Vigyan)
  {
    id: BigInt(207),
    name: "Chapter 7: Gati (Motion)",
    subject: "Science",
    class: BigInt(9),
    medium: Medium.hindi,
    contentType: ContentType.video,
    content:
      "भौतिक विज्ञान | गति - दूरी, विस्थापन, वेग और त्वरण। NCERT Class 9 Hindi Medium",
    teacher: "NCERT (Hindi)",
    videoUrl: "https://www.youtube.com/watch?v=FVkPBIXwShY",
  },
  {
    id: BigInt(208),
    name: "Chapter 8: Bal tatha Gati ke Niyam",
    subject: "Science",
    class: BigInt(9),
    medium: Medium.hindi,
    contentType: ContentType.video,
    content:
      "भौतिक विज्ञान | बल तथा गति के नियम - न्यूटन के तीनों नियम। NCERT Class 9 Hindi Medium",
    teacher: "NCERT (Hindi)",
    videoUrl: "https://www.youtube.com/watch?v=X8L1SBYgBc4",
  },
  {
    id: BigInt(209),
    name: "Chapter 9: Gurutvakarshan (Gravitation)",
    subject: "Science",
    class: BigInt(9),
    medium: Medium.hindi,
    contentType: ContentType.video,
    content:
      "भौतिक विज्ञान | गुरुत्वाकर्षण - गुरुत्व बल और मुक्त पतन। NCERT Class 9 Hindi Medium",
    teacher: "NCERT (Hindi)",
    videoUrl: "https://www.youtube.com/watch?v=yh7E1JGlLNg",
  },
  {
    id: BigInt(210),
    name: "Chapter 10: Karya tatha Urja",
    subject: "Science",
    class: BigInt(9),
    medium: Medium.hindi,
    contentType: ContentType.video,
    content:
      "भौतिक विज्ञान | कार्य तथा ऊर्जा - कार्य, शक्ति और ऊर्जा के रूप। NCERT Class 9 Hindi Medium",
    teacher: "NCERT (Hindi)",
    videoUrl: "https://www.youtube.com/watch?v=NlFqkBhqzOI",
  },
  {
    id: BigInt(211),
    name: "Chapter 11: Dhwani (Sound)",
    subject: "Science",
    class: BigInt(9),
    medium: Medium.hindi,
    contentType: ContentType.video,
    content:
      "भौतिक विज्ञान | ध्वनि - ध्वनि तरंगें, प्रतिध्वनि और अनुप्रयोग। NCERT Class 9 Hindi Medium",
    teacher: "NCERT (Hindi)",
    videoUrl: "https://www.youtube.com/watch?v=XJm-4WTKDaY",
  },
];

export function getDemoChapters(
  classNum: number,
  subject: string,
  contentType: ContentType,
  medium: Medium,
): Chapter[] {
  const base = DEMO_CHAPTERS.filter(
    (c) =>
      Number(c.class) === classNum &&
      c.subject.toLowerCase() === subject.toLowerCase() &&
      c.contentType === contentType &&
      c.medium === medium,
  );

  if (base.length > 0) return base;

  // Generic fallback chapters
  const fallbackNames = [
    "Introduction",
    "Basic Concepts",
    "Advanced Topics",
    "Practice Problems",
    "Revision",
  ];

  return fallbackNames.map((name, i) => ({
    id: BigInt(100 + i),
    name: `Chapter ${i + 1}: ${name}`,
    subject,
    class: BigInt(classNum),
    medium,
    contentType,
    content: `This chapter covers ${name.toLowerCase()} for ${subject}, Class ${classNum}. Study this chapter carefully to understand the fundamental concepts of ${subject}.`,
    teacher: "NCERT",
    videoUrl: "",
  }));
}
