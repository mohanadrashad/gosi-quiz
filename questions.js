// =============================================
//  EDIT YOUR QUESTIONS HERE
//  - text:      question in English
//  - textAr:    question in Arabic (optional)
//  - options:   answer choices in English
//  - optionsAr: answer choices in Arabic (optional)
//  - answer:    index of correct answer (0=A, 1=B, 2=C, 3=D)
// =============================================

const QUESTIONS = [
  {
    text: "What is the capital of Saudi Arabia?",
    textAr: "ما هي عاصمة المملكة العربية السعودية؟",
    options: ["Jeddah", "Riyadh", "Mecca", "Dammam"],
    optionsAr: ["جدة", "الرياض", "مكة المكرمة", "الدمام"],
    answer: 1
  },
  {
    text: "How many hours are in a day?",
    textAr: "كم عدد ساعات اليوم؟",
    options: ["12", "18", "24", "36"],
    optionsAr: ["12", "18", "24", "36"],
    answer: 2
  },
  {
    text: "What is 15 × 4?",
    textAr: "كم يساوي 15 × 4؟",
    options: ["45", "55", "60", "65"],
    optionsAr: ["45", "55", "60", "65"],
    answer: 2
  },
  {
    text: "Which planet is closest to the Sun?",
    textAr: "أي الكواكب الأقرب إلى الشمس؟",
    options: ["Venus", "Earth", "Mars", "Mercury"],
    optionsAr: ["الزهرة", "الأرض", "المريخ", "عطارد"],
    answer: 3
  },
  {
    text: "What color do you get when you mix red and white?",
    textAr: "ما اللون الناتج عن خلط الأحمر مع الأبيض؟",
    options: ["Orange", "Pink", "Purple", "Maroon"],
    optionsAr: ["برتقالي", "وردي", "بنفسجي", "كستنائي"],
    answer: 1
  },
  {
    text: "How many days are in a week?",
    textAr: "كم عدد أيام الأسبوع؟",
    options: ["5", "6", "7", "8"],
    optionsAr: ["5", "6", "7", "8"],
    answer: 2
  },
  {
    text: "What is the largest ocean on Earth?",
    textAr: "ما هو أكبر محيط على سطح الأرض؟",
    options: ["Atlantic", "Indian", "Arctic", "Pacific"],
    optionsAr: ["الأطلسي", "الهندي", "القطبي الشمالي", "الهادئ"],
    answer: 3
  },
  {
    text: "Which language is spoken in Brazil?",
    textAr: "ما اللغة الرسمية في البرازيل؟",
    options: ["Spanish", "Portuguese", "French", "English"],
    optionsAr: ["الإسبانية", "البرتغالية", "الفرنسية", "الإنجليزية"],
    answer: 1
  },
  {
    text: "What is 100 ÷ 4?",
    textAr: "كم يساوي 100 ÷ 4؟",
    options: ["20", "25", "30", "40"],
    optionsAr: ["20", "25", "30", "40"],
    answer: 1
  },
  {
    text: "How many sides does a triangle have?",
    textAr: "كم عدد أضلاع المثلث؟",
    options: ["2", "3", "4", "5"],
    optionsAr: ["2", "3", "4", "5"],
    answer: 1
  }
];

// Number of questions per page (3 or 4)
const QUESTIONS_PER_PAGE = 3;

// Minimum correct answers to win a gift
const PASSING_SCORE = 7;
