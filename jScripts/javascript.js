//--------------------------------------------------------- SCORM

let isScormConnected = false;

// פונקציה לאתחול החיבור - קריאה בטעינת הדף
function InitSCORM() {
  if (window.pipwerks && pipwerks.SCORM) {
    isScormConnected = pipwerks.SCORM.init();
    if (isScormConnected) {
      console.log("SCORM: Connection Initialized.");
    }
  }
}

// קריאה לפונקציית האתחול בטעינה
document.addEventListener("DOMContentLoaded", () => {
  InitSCORM();
  DisplaySelected(allAnimals);
});

//--------------------------------------------------------- CODE

//מערך כרטיסיות של החיות
const allAnimals = [
  {
    image: {
      src: "images/tamar.jpeg",
      alt: "תמר הפרה",
      objectPosition: "80% 20%",
    },
    name: "תמר",
    single: true,
    description: "הייתי יתומה, מיובשת ומעורבת. כשהגעתח לחוות החופש, קרה לי נס! רותי הפרה אימצה אותי והיא אהבה אותי ללא תנאים.",
    buttonText: "בואו נכיר יותר!",
    link:"https://freedom-farm.wisite.co.il/product/%d7%a8%d7%95%d7%aa%d7%99_%d7%95%d7%aa%d7%9e%d7%a8/"
  },
  {
    image: {
      src: "images/gilad.jpg",
      alt: "גלעד הטלה",
      objectPosition: "center top",
    },
    single: true,
    name: "גלעד(י)",
    description: "נמצאתי נכה ונטוש בצד הכביש. עוברת אורח ראתה אותי והסיעה אותי לביתי החדש וכך הגעתי לחוות החופש, אחרי שיקום הצלחתי ללכת!",
    buttonText: "בואו נכיר יותר!",
    link:"https://freedom-farm.wisite.co.il/product/%d7%92%d7%9c%d7%a2%d7%93/"
  },
  {
    image: {
      src: "images/roee.jpg",
      alt: "רועי הגדי",
      objectPosition: "center top",
    },
    single: true,
    name: "רועי(קי)",
    description: "כשהגעתי לחווה הייתי גדי קטן שלא הצליח לעמוד או ללכת. אחרי שיקום הצלחתי לעמוד, לרוץ ולקפוץ. היום אני מלא אנרגיה ואוהב לשחק עם ילדים!",
    buttonText: "בואו נכיר יותר!",
    link:"https://freedom-farm.wisite.co.il/product/%d7%a8%d7%95%d7%a2%d7%99/"
  },
  {
    image: {
      src: "images/shlomit.jpg",
      alt: "שלומית החזירה",
      objectPosition: "70% 30%",
    },
    single: true,
    name: "שלומית",
    description: "כשהגעתי לחווה הייתי קטנה, חולה וחלשה. אבל עם הרבה כוח וצוות מסור התאוששתי מהר והיום אני חזירה עליזה על ארבע רגליים, עם אוזניים מתנפנפות.",
    buttonText: "בואו נכיר יותר!",
    link:"https://freedom-farm.wisite.co.il/product/%d7%a9%d7%9c%d7%95%d7%9e%d7%99%d7%aa/"
  },
  {
    image: {
      src: "images/miri_and_tomer.jpg",
      alt: "מירי ותומר",
      objectPosition: "60% 40%",
    },
    single: false,
    name: "מירי ותומר",
    description: "שנינו בעבר סחבנו משאות כבדים, אני (מירי) הגעתי לחווה קודם ואז הגיע תומר. וברגע - התאהבנו הפכנו לזוג לכל הדברים והעניין, ומאז אנחנו עושים הכל ביחד♥",
    buttonText: "בואו נכיר יותר!",
    link:"https://freedom-farm.wisite.co.il/product/%d7%9e%d7%99%d7%a8%d7%99-%d7%95%d7%aa%d7%95%d7%9e%d7%a8/"
  },
  {
    image: {
      src: "images/shirli.jpg",
      alt: "שירלי התרנגולת",
      objectPosition: "60% 40%",
    },
    single: true,
    name: "שירלי",
    description: "נולדתי עיוור בלול של תרנגולי הודו, היה צפוף ורועש ופחדתי מאוד. למזלי, חוות החופש אימצה אותי ואני הכוכב הראשי בסיורים, בואו לסיור בחווה ונכיר!",
    buttonText: "בואו נכיר יותר!",
    link:"https://freedom-farm.wisite.co.il/product/%d7%a9%d7%99%d7%a8%d7%9c%d7%99/"
  },
  {
    image: {
      src: "images/bili.png",
      alt: "בילי הגדי",
      objectPosition: "60% 40%",
    },
    single: true,
    name: "בילי",
    description: "אני גדי נכה שנולד בתעשיית החלב. כשנכנסתי לחוות החופש, הייתה לי פרווה לבנה מוכתמת וכוויות. אבל היום אני מלא תזזיתי וחדור מטרה להנות מהחיים!",

    buttonText: "בואו נכיר יותר!",
    link:"https://freedom-farm.wisite.co.il/product/%d7%91%d7%99%d7%9c%d7%99-2/"
  },
];

//תפריט ניווט
function ToggleNav() {
  document.getElementById("main-nav").classList.toggle("hide-mobile");
}

// סינון חיות לפי ערך חיפוש (שם או תיאור)
function Search(searchValue) {
  const filteredAnimals = [];
  const messageNotFounded = document.getElementById('message-not-founded');

    const query = searchValue.trim(); // להסרת רווחים 

  for (const animal of allAnimals) {
    const namePrefix = animal.single ? "היי אני" : "היי אנחנו"; //בדיקה האם מופיע חיה יחידה או זוג
    const name = (namePrefix + " " + animal.name + "!").trim(); 
    const matchByName = name.includes(query); //חיפוש לפי מה שמוכל
    const matchByDescription = animal.description.includes(query);

    //במידה והתוצאות חיפוש תואמות, הצגת הכרטיסיה המתאימה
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

  //הוספת כרטיסיות בצורה דינמית
  for (const animal of animals) { 
    const card = document.createElement("div");
    card.setAttribute("class", "card");

    const namePrefix = animal.single ? "היי אני" : "היי אנחנו";
    const animalName = namePrefix + " " + animal.name + "!";
    const animalLink = animal.link;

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
      onclick="window.open('${animal.link}', '_blank')"
    />
    `;

    //מוסיפים את הכרטיסייה שיצרנו לקונטייר שתוצג
    container.appendChild(card);
  }
}

//ניקוי הודעת הצלחה בעת שינוי שדות בטופס
function ClearSuccessMessage() {
  const messageSuccess = document.getElementById('message-success');

  messageSuccess.textContent = '';
}

//בדיקת תקינות של שדה שם מלא (כולל שם משפחה)
function ValidateFullName() {
  ClearSuccessMessage();

  const input = document.getElementById('full-name');
  const error = document.getElementById('full-name-error');

  const value = input.value.trim();
  
  const emptyInput = value === '';

  const hasSpace = value.includes(' ') ;

  const names = value.split(' ');
  
  // בדיקה של אורך שם פרטי ושם משפחה
  const firstNameValid = names[0] && names[0].length >= 2;
  const lastNameValid = names[1] && names[1].length >= 2;
  const fullnameValid = !emptyInput && hasSpace && firstNameValid && lastNameValid;

  if (!fullnameValid) {
    error.textContent = 'יש להזין שם פרטי ושם משפחה, לפחות שני תווים כל אחד'; //הודעת שגיאה במידה והשדה שם מלא לא תקין
    return false;
  }
  error.textContent = '';
  return true;
}

///בדיקת תקינות של שדה אימייל
function ValidateEmail() {
  ClearSuccessMessage();

  const input = document.getElementById('email');
  const error = document.getElementById('email-error');

  const value = input.value.trim();
  if (value === '') {
    error.textContent = 'יש להזין מייל';
    return false;
  }

  const atIndex = value.indexOf('@');
  const lastDotIndex = value.lastIndexOf('.');

  // בדיקות בסיסיות
  if (
    atIndex <= 0 || // אין תווים לפני @
    value.indexOf('@', atIndex+1) !== -1 || // יותר מ-@ אחד
    lastDotIndex <= atIndex + 1 || // אין תו בין @ לנקודה
    lastDotIndex === value.length - 1 || // אין סיומת אחרי הנקודה
      value.includes(' ') // בדיקה שהמייל לא מכיל רווחים
  ) {
    error.textContent = 'יש להזין מייל תקין (לדוגמה: name@example.com)'; //הודעת שגיאה, אם הוזן ערך אבל לא בפורמט התקין
    return false;
  }

  error.textContent = '';
  return true;
}

//בדיקה האם נבחרה תשובה לשאלה האם זו הפעם הראשונה שאתה מאמץ
function ValidateFirstTime() {
  ClearSuccessMessage();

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
function ValidateAnimalChoice() {
  ClearSuccessMessage();
  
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
function ValidateForm(event) {
  event.preventDefault();
  
  const messageSuccess = document.getElementById('message-success');
  const fullNameInput = document.getElementById('full-name');
  const emailInput = document.getElementById('email');


  const fullnameValid = ValidateFullName();
  const emailValid = ValidateEmail();
  const firstTimeValid = ValidateFirstTime();
  const animalChoiceValid = ValidateAnimalChoice();

  //בדיקת תקינות בכל השדות
  const valid = fullnameValid && emailValid && firstTimeValid && animalChoiceValid;

  //במידה והערך של valid שווה בהכל true
  if (valid) {
    messageSuccess.textContent = 'הפרטים התקבלו - תודה על הרצון לאמץ ולהעניק חופש '; // בהצלחה של הטופס

    // --- קוד SCORM לשמירת הנתונים ב-LMS ---
    if (isScormConnected) {
      const scorm = pipwerks.SCORM;

      // שליחת שם מלא
      SetScormInteraction(0, "Full_Name", fullNameInput.value);

      // שליחת מייל
      SetScormInteraction(1, "Email", emailInput.value);

      // שליחת תשובה: האם פעם ראשונה?
      const firstTimeVal = document.querySelector('input[name="first-time"]:checked').value;
      SetScormInteraction(2, "First_Time_Adopt", firstTimeVal);

      // שליחת תשובה: בחירת חיה
      const animalChoiceVal = document.querySelector('input[name="animal-choice"]:checked').value;
      SetScormInteraction(3, "Animal_Choice", animalChoiceVal);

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
function SetScormInteraction(index, id, response) {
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



