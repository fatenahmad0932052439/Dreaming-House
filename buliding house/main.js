// ============================================
// 1. دالة تأثير الكتابة
// ============================================
function typeWriter(element, text, speed = 150) {
    if (!element) return;
    
    // منع إعادة التشغيل إذا كان النص مكتوبًا بالفعل
    if (element.dataset.typed === "true") return;
    
    let charIndex = 0;
    element.innerHTML = ''; // مسح أي محتوى سابق
    element.dataset.typed = "true"; // علامة لمنع إعادة التشغيل
    
    function type() {
        if (charIndex < text.length) {
            const char = text.charAt(charIndex);
            
            if (char === '\n') {
                element.innerHTML += '<br />';
            } else {
                element.innerHTML += char;
            }
            
            charIndex++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// ============================================
// 2. تشغيل تأثير الكتابة للعنصر الأول (يبدأ فورًا)
// ============================================
const element1 = document.getElementById('hero-title');
if (element1) typeWriter(element1, "bulding\na house?", 120);

// ============================================
// 3. تشغيل تأثير الكتابة للعنصر الثاني (يبدأ عند التمرير)
// ============================================
const element2 = document.getElementById('vison-title');

if (element2) {
    // إنشاء مراقب للتمرير
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            // عندما يصبح العنصر مرئيًا
            if (entry.isIntersecting) {
                typeWriter(element2, "Construction \n Services", 50
                );
                // إيقاف المراقبة بعد البدء حتى لا يعيد التشغيل
                observer.unobserve(element2);
            }
        });
    }, {
        threshold: 0.3 // نسبة 30% من العنصر تظهر قبل البدء (يمكنك تعديلها)
    });
    
    // بدء مراقبة العنصر
    observer.observe(element2);
}
  // جلب جميع العناصر مرة واحدة
const elements = {
    services: document.getElementById("services"),
    services1: document.getElementById("service1"),
    services2: document.getElementById("service2"),
    services3: document.getElementById("service3"),
    services4: document.getElementById("service4"),
    constructionbutton: document.getElementById("construction-button"),
    constructiontitle: document.getElementById("construction-title"),
    part2img1: document.getElementById("part2-img1"),
     part2img2: document.getElementById("part2-img2"),
    part2img3: document.getElementById("part2-img3"),
    companypart:document.getElementById('companypart'),
    dreamanm:document.getElementById('dreamanm'),
    dreamimganm:document.getElementById('dreamimganm'),
    dreambut:document.getElementById('dreambut'),
    boxesanm:document.getElementById('boxesanm'),
    companyanm:document.getElementById('companyanm'),
    companybut:document.getElementById('companybut'),
    companyimganm:document.getElementById('companyimganm'),
    infoanm:document.getElementById('infoanm'),
   inputanm1:document.getElementById('inputanm1'),
   inputanm2:document.getElementById('inputanm2'),
   inputanm3:document.getElementById('inputanm3'),
   footeranm:document.getElementById('footeranm'),
   footerpanm:document.getElementById('footerpanm'),
   footerspananm:document.getElementById('footerspananm'),

};

// مستمع واحد فقط للتمرير
window.addEventListener('scroll', function() {
    const screenHeight = window.innerHeight;
      if (elements.footerspananm && elements.footerspananm.getBoundingClientRect().top < screenHeight) {
        elements.footerspananm.classList.add("footerspananm"); // غيرت اسم الكلاس لتجنب التضارب
    }
  
        if (elements.footerpanm && elements.footerpanm.getBoundingClientRect().top < screenHeight) {
        elements.footerpanm.classList.add("footerpanm"); // غيرت اسم الكلاس لتجنب التضارب
    }
     if (elements.footeranm && elements.footeranm.getBoundingClientRect().top < screenHeight) {
        elements.footeranm.classList.add("footeranm"); // غيرت اسم الكلاس لتجنب التضارب
    }


     if (elements.inputanm1 && elements.inputanm1.getBoundingClientRect().top < screenHeight) {
        elements.inputanm1.classList.add("inputanm"); // غيرت اسم الكلاس لتجنب التضارب
    }
     if (elements.inputanm2 && elements.inputanm2.getBoundingClientRect().top < screenHeight) {
        elements.inputanm2.classList.add("inputanm"); // غيرت اسم الكلاس لتجنب التضارب
    }
     if (elements.inputanm3 && elements.inputanm3.getBoundingClientRect().top < screenHeight) {
        elements.inputanm3.classList.add("inputanm"); // غيرت اسم الكلاس لتجنب التضارب
    }

     if (elements.infoanm && elements.infoanm.getBoundingClientRect().top < screenHeight) {
        elements.infoanm.classList.add("infoanm"); // غيرت اسم الكلاس لتجنب التضارب
    }

     if (elements.companyimganm && elements.companyimganm.getBoundingClientRect().top < screenHeight) {
        elements.companyimganm.classList.add("companyimganm"); // غيرت اسم الكلاس لتجنب التضارب
    }

     if (elements.companybut && elements.companybut.getBoundingClientRect().top < screenHeight) {
        elements.companybut.classList.add("companybut"); // غيرت اسم الكلاس لتجنب التضارب
    }

     if (elements.companyanm && elements.companyanm.getBoundingClientRect().top < screenHeight) {
        elements.companyanm.classList.add("companyanm"); // غيرت اسم الكلاس لتجنب التضارب
    }

      if (elements.boxesanm && elements.boxesanm.getBoundingClientRect().top < screenHeight) {
        elements.boxesanm.classList.add("boxesanm"); // غيرت اسم الكلاس لتجنب التضارب
    }

      if (elements.dreambut && elements.dreambut.getBoundingClientRect().top < screenHeight) {
        elements.dreambut.classList.add("dreambut"); // غيرت اسم الكلاس لتجنب التضارب
    }

    if (elements.dreamimganm && elements.dreamimganm.getBoundingClientRect().top < screenHeight) {
        elements.dreamimganm.classList.add("dreamimganm"); // غيرت اسم الكلاس لتجنب التضارب
    }
    // فحص كل عنصر وإضافة الكلاس المناسب
    if (elements.services && elements.services.getBoundingClientRect().top < screenHeight) {
        elements.services.classList.add("services-anm"); // غيرت اسم الكلاس لتجنب التضارب
    }

 if (elements.companypart) {
        const rect = elements.companypart.getBoundingClientRect();
        console.log('📏 companypart top:', rect.top, 'screenHeight:', screenHeight);
        console.log('👀 شرط الظهور:', rect.top < screenHeight);
        
        if (rect.top < screenHeight && !elements.companypart.classList.contains('companypart-anm')) {
            elements.companypart.classList.add("companypart-anm");
            console.log('✅ تم إضافة companypart-anm 🎉');
        }
    } else {
        console.log('❌ companypart غير موجود في الصفحة');
    }
      
     if (elements.services1 && elements.services1.getBoundingClientRect().top < screenHeight) {
        elements.services1.classList.add("services1-anm");
    }


    if (elements.dreamanm && elements.dreamanm.getBoundingClientRect().top < screenHeight) {
        elements.dreamanm.classList.add("dreamanm");
    }
    if (elements.part2img3 && elements.part2img3.getBoundingClientRect().top < screenHeight) {
        elements.part2img3.classList.add("visonimganm");
    }
    if (elements.part2img2 && elements.part2img2.getBoundingClientRect().top < screenHeight) {
        elements.part2img2.classList.add("visonimganm");
    }
    if (elements.part2img1 && elements.part2img1.getBoundingClientRect().top < screenHeight) {
        elements.part2img1.classList.add("visonimganm");
    }
     if (elements.   constructionbutton && elements. constructiontitle.getBoundingClientRect().top < screenHeight) {
        elements.   constructionbutton.classList.add("construction-button-anm");
    }
    
    if (elements.services2 && elements.services2.getBoundingClientRect().top < screenHeight) {
        elements.services2.classList.add("services2-anm");
    }
    
    if (elements.services3 && elements.services3.getBoundingClientRect().top < screenHeight) {
        elements.services3.classList.add("services3-anm");
    }
    
    if (elements.services4 && elements.services4.getBoundingClientRect().top < screenHeight) {
        elements.services4.classList.add("services4-anm");
    }
    
    if (elements.constructiontitle && elements.constructiontitle.getBoundingClientRect().top < screenHeight) {
        elements.constructiontitle.classList.add("construction-title-anm");
    }
});