//--------------------------------------------------------- SCORM

let isScormConnected = false;

// פונקציה לאתחול החיבור - קריאה בטעינת הדף
function initSCORM() {
  if (window.pipwerks && pipwerks.SCORM) {
    isScormConnected = pipwerks.SCORM.init();
    if (isScormConnected) {
      console.log("SCORM: Connection Initialized.");
    }
  }
}

// קריאה לפונקציית האתחול בטעינה
document.addEventListener("DOMContentLoaded", () => {
  initSCORM();
  DisplaySelected(allAnimals);
});

//--------------------------------------------------------- CODE


const allAnimals = [
  {
    image: {
      src: "images/tamar.jpeg",
      alt: "תמר הפרה",
      objectPosition: "80% 20%",
    },
    name: "תמר",
    single: true,
    description:
      "הייתי יתומה, מיובשת ומעורבת.\nכשהגעתח לחוות החופש, קרה לי נס!\nרותי הפרה אימצה אותי\nוהיא אהבה אותי ללא תנאים.",
    buttonText: "בואו נכיר יותר!",
  },
  {
    image: {
      src: "images/gilad.jpg",
      alt: "גלעד הטלה",
      objectPosition: "center top",
    },
    single: true,
    name: "גלעד(י)",
    description:
      "נמצאתי נכה ונטוש בצד הכביש.\nעוברת אורח ראתה אותי והסיעה אותי\nלביתי החדש וכך הגעתי לחוות החופש,\nאחרי שיקום הצלחתי ללכת!",
    buttonText: "בואו נכיר יותר!",
  },
  {
    image: {
      src: "images/roee.jpg",
      alt: "רועי הגדי",
      objectPosition: "center top",
    },
    single: true,
    name: "רועי(קי)",
    description:
      "כשהגעתי לחווה הייתי גדי קטן שלא\nהצליח לעמוד או ללכת. אחרי שיקום\nהצלחתי לעמוד, לרוץ ולקפוץ. היום אני\nמלא אנרגיה ואוהב לשחק עם ילדים!",
    buttonText: "בואו נכיר יותר!",
  },
  {
    image: {
      src: "images/shlomit.jpg",
      alt: "שלומית החזירה",
      objectPosition: "70% 30%",
    },
    single: true,
    name: "שלומית",
    description:
      "כשהגעתי לחווה הייתי קטנה, חולה\nוחלשה. אבל עם הרבה כוח וצוות מסור\nהתאוששתי מהר והיום אני חזרזירה עליזה\nעל ארבע רגליים, עם אוזניים מתנפנפות.",
    buttonText: "בואו נכיר יותר!",
  },
  {
    image: {
      src: "images/miri_and_tomer.jpg",
      alt: "מירי ותומר",
      objectPosition: "60% 40%",
    },
    single: false,
    name: "מירי ותומר",
    description:
      "שנינו בעבר סחבנו משאות כבדים, אני\n(מירי) הגעתי לחווה קודם ואז הגיע תומר.\nוברגע - התאהבנו הפכנו לזוג לכל דברים\nועניין, ומאז אנחנו עושים הכל ביחד♥",
    buttonText: "בואו נכיר יותר!",
  },
  {
    image: {
      src: "images/shirli.jpg",
      alt: "שירלי התרנגולת",
      objectPosition: "60% 40%",
    },
    single: true,
    name: "שירלי",
    description:
      "נולדתי עיוור בלול של תרנגולי הודו, היה\nצפוף ורועש ופחדתי מאוד. למזלי,\nחוות החופש אימצה אותי ואני הכוכב\nהראשי בסיורים, בואו לסיור בחווה ונכיר!",
    buttonText: "בואו נכיר יותר!",
  },
  {
    image: {
      src: "images/bili.png",
      alt: "בילי הגדי",
      objectPosition: "60% 40%",
    },
    single: true,
    name: "בילי",
    description:
      "אני גדי נכה שנולד בתעשיית החלב.\nכשנכנסתי לחוות החופש, הייתה לי פרווה\nלבנה מוכתמת וכוויות. אבל היום אני מלא\nתזזיתי וחדור מטרה להנות מהחיים!",
    buttonText: "בואו נכיר יותר!",
  },
];


function toggleNav() {
  document.getElementById("main-nav").classList.toggle("hide-mobile");
}

// סינון חיות לפי ערך חיפוש (שם או תיאור)
function Search(searchValue) {
  const filteredAnimals = [];
  const messageNotFounded = document.getElementById('message-not-founded');

  for (const animal of allAnimals) {
    const namePrefix = animal.single ? "היי אני" : "היי אנחנו";
    const name = namePrefix + animal.name + "!";

    const matchByName = name.includes(searchValue);
    const matchByDescription = animal.description.includes(searchValue);

    if (matchByName || matchByDescription) {
      filteredAnimals.push(animal);
    }
  }
  
  //הצגת הודעה במידה ולא קיים ערך שהוקלד בחיפוש
  if (filteredAnimals.length === 0) {
    messageNotFounded.textContent = 'נראה שאין פה את מי שחיפשתם. אולי חיה אחרת תכבוש את לבכם?';
  } else {
    messageNotFounded.textContent = '';
  }

  DisplaySelected(filteredAnimals);
}

//הצגת כרטיסיות חיות לפי מערך נתון
function DisplaySelected(animals) {
  const container = document.getElementById("cards-container");

  // Clear existing cards
  container.innerHTML = "";

  for (const animal of animals) { //הוספת כרטיסיות בצורה דינמית
    const card = document.createElement("div");
    card.setAttribute("class", "card");

    const namePrefix = animal.single ? "היי אני" : "היי אנחנו";
    const animalName = namePrefix + " " + animal.name + "!";

    //מייצרים את התוכן של הכרטיסייה מחדש
    card.innerHTML = `
    <div>
      <div class="card-image">
        <img 
          src="${animal.image.src}" 
          alt="${animal.image.alt}" 
          style="object-position: ${animal.image.objectPosition};"
        />
      </div>
  
      <div class="card-content">
        <h3><b>${animalName}</b></h3>
        <p>${animal.description.replace(/\n/g, "<br>")}</p>
      </div>
    </div>
          
    <input 
      type="button" 
      value="${animal.buttonText}" 
      class="card-button"
    />
    `;

    //מוסיפים את הכרטיסייה שיצרנו לקונטייר שתוצג
    container.appendChild(card);
  }
}

//ניקוי הודעת הצלחה בעת שינוי שדות בטופס
function clearSuccessMessage() {
  const messageSuccess = document.getElementById('message-success');

  messageSuccess.textContent = '';
}

//בדיקת תקינות של שדה שם מלא (כולל שם משפחה)
function validateFullName() {
  clearSuccessMessage();

  const input = document.getElementById('full-name');
  const error = document.getElementById('full-name-error');

  const value = input.value;
  
  const emptyInput = value === '';

  const hasSpace = value.includes(' ');

  const names = value.split(' ');
  const isLastNameEmpty = names[1] == '';

  const fullnameValid = !emptyInput && hasSpace && !isLastNameEmpty;
  
  if (!fullnameValid) {
    error.textContent = 'יש להזין שם מלא';
    return false;
  }
  error.textContent = '';
  return true;
}

//בדיקת תקינות של שדה אימייל
function validateEmail() {
  clearSuccessMessage();

  const input = document.getElementById('email');
  const error = document.getElementById('email-error');

  if (input.value === '') {
    error.textContent = 'יש להזין מייל';
    return false;
  }
  if (!input.value.includes('@') || !input.value.includes('.')) {
    error.textContent = 'המייל שהוזן אינו בפורמט תקין';
    return false;
  }
  error.textContent = '';
  return true;
}

//בדיקה האם נבחרה תשובה לשאלה האם זו הפעם הראשונה שאתה מאמץ
function validateFirstTime() {
  clearSuccessMessage();

  const error = document.getElementById('first-time-error');
  const selected = document.querySelector('input[name="first-time"]:checked');

  if (!selected) {
    error.textContent = 'נא לבחור אם זו הפעם הראשונה שאת/ה מאמץ/ת חיה';
    return false;
  }
  error.textContent = '';
  return true;
}

//בדיקה האם נבחרה שם חיה לאימוץ
function validateAnimalChoice() {
  clearSuccessMessage();
  
  const error = document.getElementById('animal-choice-error');
  const selected = document.querySelector('input[name="animal-choice"]:checked');

  if (!selected) {
    error.textContent = 'נא לבחור חיה לאימוץ';
    return false;
  }
  error.textContent = '';
  return true;
}

//וידוא טופס מלא וטיפול במקרה של הצלחה
function validateForm(event) {
  event.preventDefault();
  
  const messageSuccess = document.getElementById('message-success');
  const fullNameInput = document.getElementById('full-name');
  const emailInput = document.getElementById('email');


  const fullnameValid = validateFullName();
  const emailValid = validateEmail();
  const firstTimeValid = validateFirstTime();
  const animalChoiceValid = validateAnimalChoice();


  const valid = fullnameValid && emailValid && firstTimeValid && animalChoiceValid;

  if (valid) {
    messageSuccess.textContent = 'הפרטים התקבלו - תודה על הרצון לאמץ ולהעניק חופש '; // בהצלחה של הטופס

    // --- קוד SCORM לשמירת הנתונים ב-LMS ---
    if (isScormConnected) {
      const scorm = pipwerks.SCORM;

      // שליחת שם מלא
      setScormInteraction(0, "Full_Name", fullNameInput.value);

      // שליחת מייל
      setScormInteraction(1, "Email", emailInput.value);

      // שליחת תשובה: האם פעם ראשונה?
      const firstTimeVal = document.querySelector('input[name="first-time"]:checked').value;
      setScormInteraction(2, "First_Time_Adopt", firstTimeVal);

      // שליחת תשובה: בחירת חיה
      const animalChoiceVal = document.querySelector('input[name="animal-choice"]:checked').value;
      setScormInteraction(3, "Animal_Choice", animalChoiceVal);

      // הגדרת הסטטוס כ"הושלם"
      scorm.set("cmi.core.lesson_status", "completed");
      scorm.save(); // שמירה סופית
      console.log("SCORM: All data sent to LMS.");
    }

    // ריקון תאי טקסט בטופס
    fullNameInput.value = ''
    emailInput.value = ''

    //איפוס של האם פעם רשונה שמאמצים
    const firstTimeRadios = document.querySelectorAll('input[name="first-time"]');
    firstTimeRadios.forEach(radio => radio.checked = false);

    //איפוס של בחירת חיה
    const animalChoiceRadios = document.querySelectorAll('input[name="animal-choice"]');
    animalChoiceRadios.forEach(radio => radio.checked = false);
  }

  return valid; // בסוף מחזירים אם תקין או שלא
}


//בעת עליית העמוד טוען את כל החיות לתצוגה
document.addEventListener("DOMContentLoaded", () => {
  DisplaySelected(allAnimals);
});

//--------------------------------------------------------- SCORM

// פונקציית עזר שבונה את האינטראקציה עבור ה-LMS
function setScormInteraction(index, id, response) {
  const base = `cmi.interactions.${index}`;
  pipwerks.SCORM.set(`${base}.id`, id);
  pipwerks.SCORM.set(`${base}.student_response`, response);
  pipwerks.SCORM.set(`${base}.type`, "fill-in");
  pipwerks.SCORM.set(`${base}.result`, "neutral");
}

// ניתוק הקשר כשסוגרים את החלון
window.addEventListener('beforeunload', () => {
  if (isScormConnected) {
    pipwerks.SCORM.quit();
  }
});



