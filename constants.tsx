
import { Grade, Chapter } from './types';

export const CURRICULUM_DATA: Record<Grade, Chapter[]> = {
  [Grade.Primary1]: [
    { 
      id: 'p1-c1', chapterNum: 1, title: { EN: 'Numbers up to 10', AR: 'الفصل ١: الأعداد حتى ١٠' }, 
      lessons: [
        { id: 'p1-c1-l1', lessonNum: 1, title: { EN: 'Numbers 1 to 3', AR: 'الدرس ١: الأعداد من ١ إلى ٣' }, toolType: 'counters', data: { target: 3, items: ['apple'] } },
        { id: 'p1-c1-l3', lessonNum: 3, title: { EN: 'Number 0', AR: 'الدرس ٣: العدد صفر' }, toolType: 'counters', data: { target: 0, items: ['apple'] } },
        { id: 'p1-c1-l4', lessonNum: 4, title: { EN: 'Numbers 4 & 5', AR: 'الدرس ٤: العد ٤ و ٥' }, toolType: 'counters', data: { target: 5, items: ['star'] } },
        { id: 'p1-c1-l6', lessonNum: 6, title: { EN: 'Numbers 6 to 10', AR: 'الدرس ٦: الأعداد من ٦ إلى ١٠' }, toolType: 'counters', data: { target: 10, items: ['star'] } },
        { id: 'p1-c1-l10', lessonNum: 10, title: { EN: 'Comparing Numbers', AR: 'الدرس ١٠: مقارنة الأعداد حتى ١٠' }, toolType: 'whiteboard', data: { title: 'مقارنة الأعداد' } }
      ] 
    },
    { 
      id: 'p1-c2', chapterNum: 2, title: { EN: 'What is the location?', AR: 'الفصل ٢: ما هو الموقع؟' }, 
      lessons: [
        { id: 'p1-c2-l11', lessonNum: 11, title: { EN: 'Above and Below', AR: 'الدرس ١١: أعلى وأسفل' }, toolType: 'whiteboard', data: { title: 'أعلى وأسفل' } },
        { id: 'p1-c2-l12', lessonNum: 12, title: { EN: 'Inside and Outside', AR: 'الدرس ١٢: داخل وخارج' }, toolType: 'whiteboard', data: { title: 'داخل وخارج' } },
        { id: 'p1-c2-l15', lessonNum: 15, title: { EN: 'Front and Back', AR: 'الدرس ١٥: أمام وخلف' }, toolType: 'whiteboard', data: { title: 'أمام وخلف' } },
        { id: 'p1-c2-l20', lessonNum: 20, title: { EN: 'Review Positions', AR: 'الدرس ٢٠: مراجعة المواقع' }, toolType: 'whiteboard', data: { title: 'مراجعة' } }
      ] 
    },
    { 
      id: 'p1-c3', chapterNum: 3, title: { EN: 'Addition', AR: 'الفصل ٣: الجمع' }, 
      lessons: [
        { id: 'p1-c3-l21', lessonNum: 21, title: { EN: 'Adding with Pictures', AR: 'الدرس ٢١: الجمع باستخدام الصور' }, toolType: 'counters', data: { target: 10, items: ['orange'] } },
        { id: 'p1-c3-l25', lessonNum: 25, title: { EN: 'The plus sign (+)', AR: 'الدرس ٢٥: علامة الجمع (+)' }, toolType: 'counters', data: { target: 5, items: ['apple'] } },
        { id: 'p1-c3-l30', lessonNum: 30, title: { EN: 'Addition Stories', AR: 'الدرس ٣٠: قصص الجمع' }, toolType: 'whiteboard', data: { title: 'ارسم قصة جمع' } }
      ] 
    },
    { 
      id: 'p1-c4', chapterNum: 4, title: { EN: 'Subtraction', AR: 'الفصل ٤: الطرح' }, 
      lessons: [
        { id: 'p1-c4-l31', lessonNum: 31, title: { EN: 'Taking Away', AR: 'الدرس ٣١: الطرح بالعد للأسفل' }, toolType: 'counters', data: { target: 5, items: ['apple'] } },
        { id: 'p1-c4-l35', lessonNum: 35, title: { EN: 'The minus sign (-)', AR: 'الدرس ٣٥: علامة الطرح (-)' }, toolType: 'counters', data: { target: 5, items: ['apple'] } },
        { id: 'p1-c4-l40', lessonNum: 40, title: { EN: 'Subtraction Stories', AR: 'الدرس ٤٠: قصص الطرح' }, toolType: 'whiteboard', data: { title: 'ارسم قصة طرح' } }
      ] 
    },
    { 
      id: 'p1-c5', chapterNum: 5, title: { EN: 'Comparing Lengths', AR: 'الفصل ٥: مقارنة الأطوال' }, 
      lessons: [
        { id: 'p1-c5-l41', lessonNum: 41, title: { EN: 'Longer and Shorter', AR: 'الدرس ٤١: أطول وأقصر' }, toolType: 'measurement', data: {} },
        { id: 'p1-c5-l45', lessonNum: 45, title: { EN: 'Comparing Heights', AR: 'الدرس ٤٥: مقارنة الارتفاعات' }, toolType: 'measurement', data: {} },
        { id: 'p1-c5-l50', lessonNum: 50, title: { EN: 'Ordering Lengths', AR: 'الدرس ٥٠: الترتيب حسب الطول' }, toolType: 'measurement', data: {} }
      ] 
    },
    { 
      id: 'p1-c6', chapterNum: 6, title: { EN: 'Representing Data', AR: 'الفصل ٦: تمثيل البيانات' }, 
      lessons: [
        { id: 'p1-c6-l51', lessonNum: 51, title: { EN: 'Picture Graphs', AR: 'الدرس ٥١: التمثيل البياني بالصور' }, toolType: 'graph', data: { labels: ['🍎', '🍌'], values: [3, 5] } },
        { id: 'p1-c6-l55', lessonNum: 55, title: { EN: 'Tally Marks', AR: 'الدرس ٥٥: علامات العد' }, toolType: 'whiteboard', data: { title: 'علامات العد' } },
        { id: 'p1-c6-l60', lessonNum: 60, title: { EN: 'Review Graphs', AR: 'الدرس ٦٠: مراجعة الرسوم البيانية' }, toolType: 'graph', data: { labels: ['A', 'B', 'C'], values: [2, 4, 1] } }
      ] 
    },
    { 
      id: 'p1-c7', chapterNum: 7, title: { EN: 'Numbers greater than 10', AR: 'الفصل ٧: الأعداد الأكبر من ١٠' }, 
      lessons: [
        { id: 'p1-c7-l61', lessonNum: 61, title: { EN: 'Numbers 11 to 15', AR: 'الدرس ٦١: الأعداد من ١١ إلى ١٥' }, toolType: 'counters', data: { target: 15, items: ['star'] } },
        { id: 'p1-c7-l65', lessonNum: 65, title: { EN: 'Numbers up to 20', AR: 'الدرس ٦٥: الأعداد حتى ٢٠' }, toolType: 'counters', data: { target: 20, items: ['star'] } },
        { id: 'p1-c7-l70', lessonNum: 70, title: { EN: 'Place Value Intro', AR: 'الدرس ٧٠: مقدمة للآحاد والعشرات' }, toolType: 'placeValue', data: {} }
      ] 
    },
    { 
      id: 'p1-c8', chapterNum: 8, title: { EN: 'Reading the Clock', AR: 'الفصل ٨: قراءة الساعة' }, 
      lessons: [
        { id: 'p1-c8-l71', lessonNum: 71, title: { EN: 'O\'clock Time', AR: 'الدرس ٧١: الساعة والوقت بالساعات' }, toolType: 'clock', data: {} },
        { id: 'p1-c8-l75', lessonNum: 75, title: { EN: 'Analog vs Digital', AR: 'الدرس ٧٥: الساعة ذات العقارب والرقمية' }, toolType: 'clock', data: {} },
        { id: 'p1-c8-l80', lessonNum: 80, title: { EN: 'Half-Past Time', AR: 'الدرس ٨٠: الوقت ونصف الساعة' }, toolType: 'clock', data: {} }
      ] 
    },
    { 
      id: 'p1-c9', chapterNum: 9, title: { EN: 'Operations involving 3 numbers', AR: 'الفصل ٩: العمليات التي تتضمن ٣ أعداد' }, 
      lessons: [
        { id: 'p1-c9-l81', lessonNum: 81, title: { EN: 'Adding 3 numbers', AR: 'الدرس ٨١: جمع ٣ أعداد' }, toolType: 'counters', data: { target: 15, items: ['apple'] } },
        { id: 'p1-c9-l85', lessonNum: 85, title: { EN: 'Subtracting from 3', AR: 'الدرس ٨٥: الطرح من ٣ أعداد' }, toolType: 'counters', data: { target: 10, items: ['apple'] } },
        { id: 'p1-c9-l90', lessonNum: 90, title: { EN: 'Fact Families', AR: 'الدرس ٩٠: عائلات الحقائق' }, toolType: 'whiteboard', data: { title: 'عائلة الحقائق' } }
      ] 
    }
  ],
  [Grade.Primary2]: [
    {
      id: 'p2-c1', chapterNum: 1, title: { EN: 'Chapter 1: Representing Data', AR: 'الفصل الأول: تمثيل البيانات' },
      lessons: [
        { id: 'p2-c1-l1', lessonNum: 1, title: { EN: 'Reading Data', AR: 'الدرس ١: قراءة البيانات' }, toolType: 'graph', data: { labels: ['A', 'B'], values: [5, 3] } },
        { id: 'p2-c1-l2', lessonNum: 2, title: { EN: 'Collecting Data', AR: 'الدرس ٢: جمع وتمثيل البيانات' }, toolType: 'graph', data: { labels: ['Red', 'Blue'], values: [4, 6] } },
        { id: 'p2-c1-l3', lessonNum: 3, title: { EN: 'Comparing Data', AR: 'الدرس ٣: مقارنة البيانات' }, toolType: 'graph', data: { labels: ['X', 'Y'], values: [8, 2] } },
        { id: 'p2-c1-l4', lessonNum: 4, title: { EN: 'Interpreting Data', AR: 'الدرس ٤: تمثيل وتفسير البيانات' }, toolType: 'graph', data: { labels: ['M', 'N'], values: [5, 5] } },
        { id: 'p2-c1-l5', lessonNum: 5, title: { EN: 'Data Scale 1', AR: 'الدرس ٥: تمثيل البيانات بمقياس ١' }, toolType: 'graph', data: { labels: ['L1', 'L2'], values: [3, 4] } },
        { id: 'p2-c1-l6', lessonNum: 6, title: { EN: 'Data Scale 2', AR: 'الدرس ٦: تمثيل البيانات بمقياس ٢' }, toolType: 'graph', data: { labels: ['S2', 'S4'], values: [4, 8] } },
        { id: 'p2-c1-l7', lessonNum: 7, title: { EN: 'Data Scale 10', AR: 'الدرس ٧: تمثيل البيانات بمقياس ١٠' }, toolType: 'graph', data: { labels: ['T10', 'T20'], values: [10, 30] } },
        { id: 'p2-c1-l8', lessonNum: 8, title: { EN: 'Bar Graphs', AR: 'الدرس ٨: التمثيل البياني بالأعمدة' }, toolType: 'graph', data: { labels: ['Cat', 'Dog', 'Bird'], values: [2, 5, 3] } },
        { id: 'p2-c1-l9', lessonNum: 9, title: { EN: 'Picture Graphs', AR: 'الدرس ٩: التمثيل البياني بالصور' }, toolType: 'graph', data: { labels: ['🍎', '🍌'], values: [4, 2] } },
        { id: 'p2-c1-l10', lessonNum: 10, title: { EN: 'Graph Elements', AR: 'الدرس ١٠: عناصر التمثيل البياني' }, toolType: 'graph', data: { labels: ['Title', 'Scale'], values: [1, 1] } }
      ]
    },
    {
      id: 'p2-c2', chapterNum: 2, title: { EN: 'Chapter 2: Operation Strategies', AR: 'الفصل الثاني: استراتيجيات الجمع والطرح' },
      lessons: [
        { id: 'p2-c2-l1', lessonNum: 1, title: { EN: 'Addition by Doubling', AR: 'الدرس ١: الجمع بالمضاعفة' }, toolType: 'counters', data: { target: 10, items: ['star'] } },
        { id: 'p2-c2-l2', lessonNum: 2, title: { EN: 'Counting for Op', AR: 'الدرس ٢: الجمع أو الطرح بالعد' }, toolType: 'counters', data: { target: 12, items: ['apple'] } },
        { id: 'p2-c2-l3', lessonNum: 3, title: { EN: 'Add/Sub 10', AR: 'الدرس ٣: جمع أو طرح العدد ١٠' }, toolType: 'placeValue', data: {} },
        { id: 'p2-c2-l4', lessonNum: 4, title: { EN: 'Making 10', AR: 'الدرس ٤: الجمع أو الطرح بتكوين عشرات' }, toolType: 'counters', data: { target: 10, items: ['orange'] } },
        { id: 'p2-c2-l5', lessonNum: 5, title: { EN: 'Word Problems Addition', AR: 'الدرس ٥: مسائل كلامية على الجمع' }, toolType: 'whiteboard', data: { title: 'مسائل كلامية (+)' } },
        { id: 'p2-c2-l6', lessonNum: 6, title: { EN: 'Word Problems Subtraction', AR: 'الدرس ٦: مسائل كلامية على الطرح' }, toolType: 'whiteboard', data: { title: 'مسائل كلامية (-)' } },
        { id: 'p2-c2-l7', lessonNum: 7, title: { EN: 'Mental Addition', AR: 'الدرس ٧: تطبيقات ذهنية على الجمع' }, toolType: 'counters', data: { target: 20, items: ['star'] } },
        { id: 'p2-c2-l8', lessonNum: 8, title: { EN: 'Mental Subtraction', AR: 'الدرس ٨: تطبيقات ذهنية على الطرح' }, toolType: 'counters', data: { target: 20, items: ['star'] } },
        { id: 'p2-c2-l9', lessonNum: 9, title: { EN: 'Mixed Mental Math', AR: 'الدرس ٩: تطبيقات ذهنية على الجمع والطرح' }, toolType: 'counters', data: { target: 20, items: ['star'] } },
        { id: 'p2-c2-l10', lessonNum: 10, title: { EN: '120 Chart', AR: 'الدرس ١٠: الجمع باستخدام مخطط ١٢٠' }, toolType: 'whiteboard', data: { title: 'مخطط الـ ١٢٠' } }
      ]
    },
    {
      id: 'p2-c3', chapterNum: 3, title: { EN: 'Chapter 3: Numbers to 3-Digits', AR: 'الفصل الثالث: الأعداد حتى ٣ أرقام' },
      lessons: [
        { id: 'p2-c3-l1', lessonNum: 1, title: { EN: '3-Digit Numbers', AR: 'الدرس ١: الأعداد المكونة من ٣ أرقام' }, toolType: 'placeValue', data: {} },
        { id: 'p2-c3-l2', lessonNum: 2, title: { EN: 'More 3-Digit Numbers', AR: 'الدرس ٢: مزيد من الأعداد المكونة من ٣ أرقام' }, toolType: 'placeValue', data: {} },
        { id: 'p2-c3-l3', lessonNum: 3, title: { EN: 'Expanded Form', AR: 'الدرس ٣: الصيغة الرمزية والممتدة' }, toolType: 'placeValue', data: {} },
        { id: 'p2-c3-l4', lessonNum: 4, title: { EN: 'Number Names', AR: 'الدرس ٤: الصيغة الكلامية للأعداد' }, toolType: 'whiteboard', data: { title: 'الصيغة الكلامية' } },
        { id: 'p2-c3-l5', lessonNum: 5, title: { EN: 'More Number Names', AR: 'الدرس ٥: مزيد من الصيغة الكلامية للأعداد' }, toolType: 'whiteboard', data: { title: 'مزيد من الصيغة الكلامية' } },
        { id: 'p2-c3-l6', lessonNum: 26, title: { EN: 'Different Forms', AR: 'الدرس ٢٦: كتابة الأعداد بصيغ مختلفة' }, toolType: 'placeValue', data: {} },
        { id: 'p2-c3-l7', lessonNum: 7, title: { EN: 'Comparing Numbers', AR: 'الدرس ٧: مقارنة الأعداد' }, toolType: 'whiteboard', data: { title: 'مقارنة الأعداد ( > , < , = )' } },
        { id: 'p2-c3-l8', lessonNum: 8, title: { EN: 'More Comparison', AR: 'الدرس ٨: مزيد من مقارنة الأعداد' }, toolType: 'whiteboard', data: { title: 'مقارنة أعداد كبيرة' } },
        { id: 'p2-c3-l9', lessonNum: 9, title: { EN: 'Ordering Numbers', AR: 'الدرس ٩: ترتيب الأعداد' }, toolType: 'whiteboard', data: { title: 'الترتيب (تصاعدي/تنازلي)' } },
        { id: 'p2-c3-l10', lessonNum: 10, title: { EN: 'More Ordering', AR: 'الدرس ١٠: مزيد من ترتيب الأعداد' }, toolType: 'whiteboard', data: { title: 'مزيد من الترتيب' } }
      ]
    },
    {
      id: 'p2-c4', chapterNum: 4, title: { EN: 'Chapter 4: Ops & Regrouping', AR: 'الفصل الرابع: الجمع والطرح والتقدير' },
      lessons: [
        { id: 'p2-c4-l1', lessonNum: 1, title: { EN: 'Commutative Property', AR: 'الدرس ١: خاصية الإبدال في عملية الجمع' }, toolType: 'counters', data: { target: 8, items: ['apple'] } },
        { id: 'p2-c4-l2', lessonNum: 2, title: { EN: 'More Mental Strategies', AR: 'الدرس ٢: مزيد من التطبيقات الذهنية' }, toolType: 'counters', data: { target: 20, items: ['star'] } },
        { id: 'p2-c4-l3', lessonNum: 3, title: { EN: 'Tens and Ones', AR: 'الدرس ٣: تحليل الأعداد إلى آحاد وعشرات' }, toolType: 'placeValue', data: {} },
        { id: 'p2-c4-l4', lessonNum: 4, title: { EN: 'Add No Regroup', AR: 'الدرس ٤: الجمع بدون إعادة التجميع' }, toolType: 'placeValue', data: {} },
        { id: 'p2-c4-l5', lessonNum: 5, title: { EN: 'Sub No Regroup', AR: 'الدرس ٥: الطرح بدون إعادة التجميع' }, toolType: 'placeValue', data: {} },
        { id: 'p2-c4-l6', lessonNum: 6, title: { EN: 'Estimation', AR: 'الدرس ٦: تقدير نواتج الجمع والطرح' }, toolType: 'whiteboard', data: { title: 'التقدير' } },
        { id: 'p2-c4-l7', lessonNum: 7, title: { EN: 'Comparison Estimation', AR: 'الدرس ٧: مقارنة المجموع والتقدير' }, toolType: 'whiteboard', data: { title: 'الناتج الفعلي والتقديري' } },
        { id: 'p2-c4-l8', lessonNum: 8, title: { EN: 'Regrouping Ones', AR: 'الدرس ٨: الجمع بإعادة تجميع الآحاد' }, toolType: 'placeValue', data: {} },
        { id: 'p2-c4-l9', lessonNum: 9, title: { EN: 'More Regrouping', AR: 'الدرس ٩: مزيد من الجمع بإعادة تجميع الآحاد' }, toolType: 'placeValue', data: {} },
        { id: 'p2-c4-l10', lessonNum: 10, title: { EN: 'Add 3+ Numbers', AR: 'الدرس ١٠: جمع أكثر من عددين بإعادة تجميع الآحاد' }, toolType: 'placeValue', data: {} }
      ]
    },
    {
      id: 'p2-c5', chapterNum: 5, title: { EN: 'Chapter 5: Geometry & Measure', AR: 'الفصل الخامس: الأشكال الهندسية والقياس' },
      lessons: [
        { id: 'p2-c5-l1', lessonNum: 1, title: { EN: '2D Shapes', AR: 'الدرس ١: خواص الأشكال الهندسية' }, toolType: 'whiteboard', data: { title: 'الأشكال ثنائية الأبعاد' } },
        { id: 'p2-c5-l2', lessonNum: 2, title: { EN: 'Classify Shapes', AR: 'الدرس ٢: تصنيف الأشكال الهندسية' }, toolType: 'whiteboard', data: { title: 'تصنيف الأشكال' } },
        { id: 'p2-c5-l3', lessonNum: 3, title: { EN: 'Draw Shapes', AR: 'الدرس ٣: رسم الأشكال الهندسية' }, toolType: 'whiteboard', data: { title: 'ارسم شكل هندسي' } },
        { id: 'p2-c5-l4', lessonNum: 4, title: { EN: 'Combine Shapes', AR: 'الدرس ٤: تكوين صورة باستخدام أشكال هندسية' }, toolType: 'whiteboard', data: { title: 'تركيب الأشكال' } },
        { id: 'p2-c5-l5', lessonNum: 5, title: { EN: 'Measuring cm', AR: 'الدرس ٥: قياس الأطوال بالسنتيمترات الكاملة' }, toolType: 'measurement', data: {} },
        { id: 'p2-c5-l6', lessonNum: 6, title: { EN: 'Estimation Length', AR: 'الدرس ٦: تقدير الأطوال' }, toolType: 'measurement', data: {} },
        { id: 'p2-c5-l7', lessonNum: 7, title: { EN: 'Side Lengths', AR: 'الدرس ٧: قياس طول ضلع الشكل الهندسي' }, toolType: 'measurement', data: {} },
        { id: 'p2-c5-l8', lessonNum: 8, title: { EN: '3D Shapes', AR: 'الدرس ٨: خواص الأشكال ثلاثية الأبعاد' }, toolType: 'whiteboard', data: { title: 'المجسمات' } },
        { id: 'p2-c5-l9', lessonNum: 9, title: { EN: 'Classify 3D', AR: 'الدرس ٩: تصنيف الأشكال ثلاثية الأبعاد' }, toolType: 'whiteboard', data: { title: 'تصنيف المجسمات' } },
        { id: 'p2-c5-l10', lessonNum: 10, title: { EN: 'Build 3D', AR: 'الدرس ١٠: تكوين أشكال ثلاثية الأبعاد' }, toolType: 'whiteboard', data: { title: 'بناء المجسمات' } }
      ]
    },
    {
      id: 'p2-c6', chapterNum: 6, title: { EN: 'Chapter 6: Mass & Time', AR: 'الفصل السادس: الكتلة والوقت' },
      lessons: [
        { id: 'p2-c6-l1', lessonNum: 1, title: { EN: 'Measuring Mass', AR: 'الدرس ١: قياس الكتلة' }, toolType: 'measurement', data: {} },
        { id: 'p2-c6-l2', lessonNum: 2, title: { EN: 'Mass Units', AR: 'الدرس ٢: وحدات قياس الكتلة' }, toolType: 'measurement', data: {} },
        { id: 'p2-c6-l3', lessonNum: 3, title: { EN: 'Mass Applications', AR: 'الدرس ٣: تطبيقات على قياس الكتلة' }, toolType: 'measurement', data: {} },
        { id: 'p2-c6-l4', lessonNum: 4, title: { EN: 'More Mass Apps', AR: 'الدرس ٤: مزيد من التطبيقات على قياس الكتلة' }, toolType: 'measurement', data: {} },
        { id: 'p2-c6-l5', lessonNum: 5, title: { EN: 'AM & PM', AR: 'الدرس ٥: الوقت صباحاً ومساءً' }, toolType: 'clock', data: {} },
        { id: 'p2-c6-l6', lessonNum: 6, title: { EN: 'Make a Clock', AR: 'الدرس ٦: إنشاء ساعة حائط' }, toolType: 'clock', data: {} },
        { id: 'p2-c6-l7', lessonNum: 7, title: { EN: 'Half-Past Time', AR: 'الدرس ٧: الوقت بنصف الساعة' }, toolType: 'clock', data: {} },
        { id: 'p2-c6-l8', lessonNum: 8, title: { EN: 'Time Apps', AR: 'الدرس ٨: تطبيقات على الوقت' }, toolType: 'clock', data: {} },
        { id: 'p2-c6-l9', lessonNum: 9, title: { EN: 'Minutes Time', AR: 'الدرس ٩: الوقت بالدقائق' }, toolType: 'clock', data: {} },
        { id: 'p2-c6-l10', lessonNum: 10, title: { EN: 'More Time Apps', AR: 'الدرس ١٠: مزيد من التطبيقات على الوقت' }, toolType: 'clock', data: {} }
      ]
    }
  ],
  [Grade.Primary3]: [
    {
      id: 'p3-c1', chapterNum: 1, title: { EN: 'Chapter 1: Patterns & Measure', AR: 'الفصل الأول: الأنماط والبيانات والقياس' },
      lessons: [
        { id: 'p3-c1-l1', lessonNum: 1, title: { EN: 'Patterns', AR: 'الدرس ١: الأنماط' }, toolType: 'whiteboard', data: { title: 'الأنماط البصرية والعددية' } },
        { id: 'p3-c1-l2', lessonNum: 2, title: { EN: 'More Bar Graphs', AR: 'الدرس ٢: مزيد من التمثيل البياني بالأعمدة' }, toolType: 'graph', data: { labels: ['A', 'B', 'C'], values: [10, 20, 15] } },
        { id: 'p3-c1-l3', lessonNum: 3, title: { EN: 'Point Graphs', AR: 'الدرس ٣: التمثيل البياني بالنقاط' }, toolType: 'graph', data: { labels: ['X1', 'X2'], values: [5, 2] } },
        { id: 'p3-c1-l4', lessonNum: 4, title: { EN: 'Measuring in cm', AR: 'الدرس ٤: قياس الأطوال بالسنتيمتر' }, toolType: 'measurement', data: {} },
        { id: 'p3-c1-l5', lessonNum: 5, title: { EN: 'Measuring in m', AR: 'الدرس ٥: قياس الأطوال بالمتر' }, toolType: 'measurement', data: {} },
        { id: 'p3-c1-l6', lessonNum: 6, title: { EN: 'Measuring in mm', AR: 'الدرس ٦: قياس الأطوال بالملليمتر' }, toolType: 'measurement', data: {} }
      ]
    },
    {
      id: 'p3-c2', chapterNum: 2, title: { EN: 'Chapter 2: Numbers & Multiplication', AR: 'الفصل الثاني: الأعداد والضرب' },
      lessons: [
        { id: 'p3-c2-l1', lessonNum: 1, title: { EN: 'Thousands', AR: 'الدرس ١: الآلاف' }, toolType: 'placeValue', data: {} },
        { id: 'p3-c2-l2', lessonNum: 2, title: { EN: 'More Thousands', AR: 'الدرس ٢: مزيد من الآلاف' }, toolType: 'placeValue', data: {} },
        { id: 'p3-c2-l3', lessonNum: 3, title: { EN: '10k & 100k', AR: 'الدرس ٣: عشرات الآلاف - مئات الآلاف' }, toolType: 'placeValue', data: {} },
        { id: 'p3-c2-l4', lessonNum: 4, title: { EN: 'Different Forms', AR: 'الدرس ٤: صيغ مختلفة لكتابة الأعداد' }, toolType: 'whiteboard', data: { title: 'صيغ الأعداد' } },
        { id: 'p3-c2-l5', lessonNum: 5, title: { EN: 'Arrays', AR: 'الدرس ٥: المصفوفات' }, toolType: 'whiteboard', data: { title: 'المصفوفات' } },
        { id: 'p3-c2-l6', lessonNum: 6, title: { EN: 'Multiplication Concept', AR: 'الدرس ٦: مفهوم الضرب' }, toolType: 'counters', data: { target: 12, items: ['apple'] } },
        { id: 'p3-c2-l7', lessonNum: 7, title: { EN: 'Commutative Property', AR: 'الدرس ٧: خاصية الإبدال في الضرب' }, toolType: 'counters', data: { target: 15, items: ['star'] } }
      ]
    },
    {
      id: 'p3-c3', chapterNum: 3, title: { EN: 'Chapter 3: Mult, Div & Time', AR: 'الفصل الثالث: الضرب والقسمة والوقت' },
      lessons: [
        { id: 'p3-c3-l1', lessonNum: 1, title: { EN: 'Mult Word Problems', AR: 'الدرس ١: مسائل كلامية على الضرب' }, toolType: 'whiteboard', data: { title: 'مسائل الضرب' } },
        { id: 'p3-c3-l2', lessonNum: 2, title: { EN: 'Mult Life Apps', AR: 'الدرس ٢: تطبيقات حياتية على الضرب' }, toolType: 'whiteboard', data: { title: 'الضرب في حياتنا' } },
        { id: 'p3-c3-l3', lessonNum: 3, title: { EN: 'Multiples 2 & 3', AR: 'الدرس ٣: مضاعفات العددين ٢، ٣' }, toolType: 'counters', data: { target: 18, items: ['star'] } },
        { id: 'p3-c3-l4', lessonNum: 4, title: { EN: 'Multiples 5 & 10', AR: 'الدرس ٤: مضاعفات العددين ٥، ١٠' }, toolType: 'counters', data: { target: 50, items: ['apple'] } },
        { id: 'p3-c3-l5', lessonNum: 5, title: { EN: 'Factors via Arrays', AR: 'الدرس ٥: عوامل العدد باستخدام المصفوفات' }, toolType: 'whiteboard', data: { title: 'عوامل الأعداد' } },
        { id: 'p3-c3-l6', lessonNum: 6, title: { EN: 'Time', AR: 'الدرس ٦: الوقت' }, toolType: 'clock', data: {} },
        { id: 'p3-c3-l7', lessonNum: 7, title: { EN: 'Time Apps', AR: 'الدرس ٧: تطبيقات حياتية على الوقت' }, toolType: 'clock', data: {} },
        { id: 'p3-c3-l8', lessonNum: 8, title: { EN: 'Division Concept', AR: 'الدرس ٨: مفهوم القسمة' }, toolType: 'counters', data: { target: 20, items: ['orange'] } },
        { id: 'p3-c3-l9', lessonNum: 9, title: { EN: 'Division Apps', AR: 'الدرس ٩: تطبيقات حياتية على القسمة' }, toolType: 'counters', data: { target: 10, items: ['apple'] } },
        { id: 'p3-c3-l10', lessonNum: 10, title: { EN: 'Mult & Div Relation', AR: 'الدرس ١٠: العلاقة بين الضرب والقسمة' }, toolType: 'counters', data: { target: 12, items: ['apple'] } }
      ]
    },
    {
      id: 'p3-c4', chapterNum: 4, title: { EN: 'Chapter 4: Geometry & Area', AR: 'الفصل الرابع: المضلعات والمساحة' },
      lessons: [
        { id: 'p3-c4-l1', lessonNum: 1, title: { EN: 'Polygons', AR: 'الدرس ١: المضلعات' }, toolType: 'whiteboard', data: { title: 'الأشكال المضلعة' } },
        { id: 'p3-c4-l2', lessonNum: 2, title: { EN: 'Quadrilaterals', AR: 'الدرس ٢: خواص الأشكال الرباعية' }, toolType: 'whiteboard', data: { title: 'المتوازي والمعين' } },
        { id: 'p3-c4-l3', lessonNum: 3, title: { EN: 'Area', AR: 'الدرس ٣: المساحة' }, toolType: 'whiteboard', data: { title: 'مفهوم المساحة' } },
        { id: 'p3-c4-l4', lessonNum: 4, title: { EN: 'Equal Areas', AR: 'الدرس ٤: مستطيلات متساوية المساحة' }, toolType: 'whiteboard', data: { title: 'مساحات متساوية' } },
        { id: 'p3-c4-l5', lessonNum: 5, title: { EN: 'Area via Models', AR: 'الدرس ٥: المساحة باستخدام النماذج' }, toolType: 'whiteboard', data: { title: 'رسم المساحة' } },
        { id: 'p3-c4-l6', lessonNum: 6, title: { EN: 'Split Arrays Area', AR: 'الدرس ٦: المساحة بتقسيم المصفوفات' }, toolType: 'whiteboard', data: { title: 'تقسيم المصفوفة' } },
        { id: 'p3-c4-l7', lessonNum: 7, title: { EN: 'Distributive Prop', AR: 'الدرس ٧: خاصية التوزيع في الضرب' }, toolType: 'counters', data: { target: 12, items: ['apple'] } }
      ]
    },
    {
      id: 'p3-c5', chapterNum: 5, title: { EN: 'Chapter 5: Perimeter & Area', AR: 'الفصل الخامس: المحيط والمساحة' },
      lessons: [
        { id: 'p3-c5-l1', lessonNum: 1, title: { EN: 'Perimeter', AR: 'الدرس ١: محيط المضلعات' }, toolType: 'measurement', data: {} },
        { id: 'p3-c5-l2', lessonNum: 2, title: { EN: 'Perim vs Area', AR: 'الدرس ٢: المحيط والمساحة' }, toolType: 'measurement', data: {} },
        { id: 'p3-c5-l3', lessonNum: 3, title: { EN: 'Area Dimensions', AR: 'الدرس ٣: المساحة باستخدام الأبعاد' }, toolType: 'measurement', data: {} },
        { id: 'p3-c5-l4', lessonNum: 4, title: { EN: 'Area Strategies', AR: 'الدرس ٤: المساحة باستراتيجيات متنوعة' }, toolType: 'whiteboard', data: { title: 'استراتيجيات المساحة' } },
        { id: 'p3-c5-l5', lessonNum: 5, title: { EN: 'Diff Perim Same Area', AR: 'الدرس ٥: محيطات مختلفة لنفس المساحة' }, toolType: 'whiteboard', data: { title: 'المساحة الثابتة' } },
        { id: 'p3-c5-l6', lessonNum: 6, title: { EN: 'Diff Area Same Perim', AR: 'الدرس ٦: مساحات مختلفة لنفس المحيط' }, toolType: 'whiteboard', data: { title: 'المحيط الثابت' } },
        { id: 'p3-c5-l7', lessonNum: 7, title: { EN: 'Perim Area Apps', AR: 'الدرس ٧: تطبيقات حياتية على المحيط والمساحة' }, toolType: 'whiteboard', data: { title: 'تطبيقات هندسية' } },
        { id: 'p3-c5-l8', lessonNum: 8, title: { EN: 'Mult by 10s', AR: 'الدرس ٨: الضرب في مضاعفات العدد ١٠' }, toolType: 'counters', data: { target: 50, items: ['apple'] } }
      ]
    },
    {
      id: 'p3-c6', chapterNum: 6, title: { EN: 'Chapter 6: Stats & Strategies', AR: 'الفصل السادس: استراتيجيات الحساب والقياس' },
      lessons: [
        { id: 'p3-c6-l1', lessonNum: 1, title: { EN: 'Mult Patterns 10', AR: 'الدرس ١: أنماط الضرب في مضاعفات العدد ١٠' }, toolType: 'counters', data: { target: 40, items: ['star'] } },
        { id: 'p3-c6-l2', lessonNum: 2, title: { EN: 'Mult of 9', AR: 'الدرس ٢: استراتيجيات الضرب في العدد ٩' }, toolType: 'counters', data: { target: 18, items: ['apple'] } },
        { id: 'p3-c6-l3', lessonNum: 3, title: { EN: 'Fact Families Mixed', AR: 'الدرس ٣: حقائق الضرب والجمع' }, toolType: 'counters', data: { target: 20, items: ['orange'] } },
        { id: 'p3-c6-l4', lessonNum: 4, title: { EN: 'Compare Ordered Forms', AR: 'الدرس ٤: مقارنة وترتيب الأعداد بصيغ متنوعة' }, toolType: 'whiteboard', data: { title: 'المقارنة والترتيب' } },
        { id: 'p3-c6-l5', lessonNum: 5, title: { EN: 'Add Strategies', AR: 'الدرس ٥: استراتيجيات الجمع' }, toolType: 'counters', data: { target: 20, items: ['star'] } },
        { id: 'p3-c6-l6', lessonNum: 6, title: { EN: 'Sub Strategies', AR: 'الدرس ٦: استراتيجيات الطرح' }, toolType: 'counters', data: { target: 15, items: ['apple'] } },
        { id: 'p3-c6-l7', lessonNum: 7, title: { EN: 'Life Add/Sub Apps', AR: 'الدرس ٧: تطبيقات حياتية على الجمع والطرح' }, toolType: 'whiteboard', data: { title: 'قصص حسابية' } },
        { id: 'p3-c6-l8', lessonNum: 8, title: { EN: 'Capacity', AR: 'الدرس ٨: السعة' }, toolType: 'measurement', data: {} },
        { id: 'p3-c6-l9', lessonNum: 9, title: { EN: 'Read Capacity', AR: 'الدرس ٩: قراءة السعة' }, toolType: 'measurement', data: {} }
      ]
    }
  ]
};

export const UI_STRINGS = {
  welcome: { 
    EN: "Welcome! I'm Miss Sara, your Smart Math Teacher.", 
    AR: "أهلاً بك! أنا ميس سارة معلمة الرياضيات (الماث) الذكية الخاصة بك." 
  },
  teacherTitle: {
    EN: "Miss Sara - Math Teacher",
    AR: "ميس سارة - معلمة الماث"
  },
  selectGrade: { EN: "Select your grade:", AR: "اختر صفك الدراسي:" },
  selectLang: { EN: "Choose Language / اختر اللغة:", AR: "Choose Language / اختر اللغة:" },
  startLesson: { EN: "Start Learning", AR: "ابدأ الدرس" },
  next: { EN: "Next", AR: "التالي" },
  back: { EN: "Back", AR: "السابق" },
  finish: { EN: "Finish", AR: "إنهاء" },
  themes: { EN: "Curriculum Contents", AR: "مكونات المنهج" },
  chapters: { EN: "Chapters", AR: "الفصول" },
  lessons: { EN: "Lessons", AR: "الدروس" },
  chooseLesson: { EN: "Choose a chapter to explore lessons", AR: "اختر فصلاً لاستكشاف الدروس" },
  askExplain: { EN: "Explain Lesson", AR: "اشرحي الدرس" },
  askClarify: { EN: "Clarify", AR: "وضحي لي" },
  askExplainExercise: { EN: "Explain Exercises", AR: "اشرحي التمارين" },
  askDraw: { EN: "Draw & Explain", AR: "ارسمي واشرحي" },
  askMe: { EN: "Ask Me!", AR: "اسأليني!" },
  micButton: { EN: "Ask/Answer", AR: "اسأل/أجب" },
  statusThinking: { EN: "Miss Sara is thinking...", AR: "ميس سارة تفكر..." },
  statusSpeaking: { EN: "Miss Sara is speaking...", AR: "ميس سارة تتحدث..." },
  statusIdle: { EN: "Miss Sara is waiting for you", AR: "ميس سارة في انتظارك" },
  statusListening: { EN: "Listening to you...", AR: "أنا أسمعك الآن..." }
};
