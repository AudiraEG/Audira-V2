/* AUDIRA Shared Runtime: Reveal, Service Modal, Theme, Form, Bilingual AR/EN, Nav & Particles */
(function(){
  if('IntersectionObserver'in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){en.target.classList.add('v');io.unobserve(en.target)}})},{threshold:.15});
    [].forEach.call(document.querySelectorAll('.rv'),function(el){io.observe(el)});
  }else{[].forEach.call(document.querySelectorAll('.rv'),function(el){el.classList.add('v')})}
})();

/* Service Detail Modal (<dialog>) */
(function(){
  var SVC={
    finance:{
      code:'FINANCE / 01',
      select:'الإدارة المالية والمحاسبية',
      ar:{
        title:'الإدارة المالية والمحاسبية',
        desc:'نقدم خدمات المحاسبة والمالية للشركات، ويمكن تحديد نطاق الإدارة وفق طبيعة النشاط وحجم العمليات.',
        scope:[
          'مسك الدفاتر والسجلات المالية.',
          'إدارة حسابات العملاء والموردين والتحصيلات والمدفوعات.',
          'متابعة الخزينة والبنوك والتدفقات النقدية.',
          'إعداد الرواتب ومستحقات العاملين.',
          'إعداد القوائم والتقارير المالية.',
          'إعداد الموازنات وتحليل التكاليف والربحية.',
          'مراجعة العمليات وتعزيز الرقابة الداخلية.'
        ],
        deliv:'قوائم وتقارير مالية دورية، سجل محاسبي منظم، وتدفقات نقدية واضحة تدعم الرقابة.',
        note:''
      },
      en:{
        title:'Financial management & accounting',
        desc:'We provide accounting and finance services for companies, with the scope set by the nature of the business and the volume of operations.',
        scope:[
          'Bookkeeping and financial records.',
          'Managing customer and supplier accounts, collections and payments.',
          'Monitoring treasury, banks and cash flow.',
          'Preparing payroll and employee entitlements.',
          'Preparing financial statements and reports.',
          'Preparing budgets and analyzing costs and profitability.',
          'Reviewing operations and strengthening internal controls.'
        ],
        deliv:'Periodic financial statements, organized accounting records, and clear cash flow visibility.',
        note:''
      }
    },
    tax:{
      code:'TAX / 02',
      select:'خدمات ضريبية',
      ar:{
        title:'الخدمات والاستشارات الضريبية',
        desc:'نساند العملاء في تنظيم ملفاتهم والتزاماتهم الضريبية ومتابعة الإجراءات ذات الصلة.',
        scope:[
          'إعداد الإقرارات الضريبية.',
          'خدمات ضريبة القيمة المضافة وضرائب الدخل.',
          'متابعة الالتزامات والمواعيد الضريبية.',
          'التخطيط والاستشارات الضريبية.',
          'التقديم الإلكتروني ومتابعة الإجراءات.',
          'التمثيل أمام الجهات الضريبية وفق التراخيص والاشتراطات المعمول بها في كل دولة.'
        ],
        deliv:'ملفات وإقرارات معدة، متابعة للمواعيد والالتزامات، ورؤية أوضح للموقف الضريبي.',
        note:'تنبيه تنظيمي: تقديم الخدمات الضريبية والتمثيل يخضع للقوانين ومتطلبات الترخيص والتفويض في الدولة المعنية.'
      },
      en:{
        title:'Tax services & advisory',
        desc:'We support clients in organizing their tax files and obligations and following the related procedures.',
        scope:[
          'Preparing tax returns.',
          'VAT and income tax services.',
          'Tracking tax obligations and deadlines.',
          'Tax planning and advisory.',
          'Electronic filing and follow-up of procedures.',
          'Representation before tax authorities under the licenses and requirements applicable in each country.'
        ],
        deliv:'Prepared tax files and returns, deadline tracking, and clearer compliance visibility.',
        note:'Regulatory note: providing tax services and representation is subject to the laws and the licensing and authorization requirements of the country concerned.'
      }
    },
    analytics:{
      code:'ANALYTICS / 03',
      select:'تحليل بيانات وذكاء أعمال',
      ar:{
        title:'تحليل البيانات وذكاء الأعمال',
        desc:'نحوّل بيانات الشركة إلى تحليلات وتقارير تساعد الإدارة على متابعة الأداء وفهم الاتجاهات.',
        scope:[
          'تحليل الإيرادات والمبيعات والمصروفات.',
          'تحليل التكاليف والربحية والتدفقات النقدية.',
          'تقارير مقارنة الموازنة بالمتحقق وتحليل الانحرافات.',
          'لوحات معلومات ومؤشرات أداء وتقارير تنفيذية.'
        ],
        deliv:'لوحات مؤشرات تفاعلية وتقارير تنفيذية متجددة تربط الأرقام بقرارات الإدارة.',
        tools:['Excel','Power BI','SQL','Python','AI'],
        note:''
      },
      en:{
        title:'Data analytics & business intelligence',
        desc:'We turn company data into analysis and reports that help management track performance and understand trends.',
        scope:[
          'Analysis of revenue, sales and expenses.',
          'Analysis of costs, profitability and cash flow.',
          'Budget-versus-actual reports and variance analysis.',
          'Dashboards, KPIs and executive reports.'
        ],
        deliv:'Interactive KPI dashboards and executive reports connecting numbers to management decisions.',
        tools:['Excel','Power BI','SQL','Python','AI'],
        note:''
      }
    },
    app:{
      code:'TECHNOLOGY / 04',
      select:'تطبيق أو حل مخصص',
      ar:{
        title:'التطبيقات والحلول التقنية المخصصة',
        desc:'نطور تطبيق أعمال مخصصاً لكل عميل وفق نشاطه واحتياجاته، ويرتبط ببيانات الشركة الفعلية بحسب إعدادات التكامل المتفق عليها.',
        scope:[
          'عرض الإيرادات والتحصيلات والأرباح والمصروفات.',
          'عرض بيانات الشركة في تقارير مجمعة وتفصيلية.',
          'إشعارات بالتغيرات والأحداث المهمة.',
          'مساعد ذكي يتفاعل باللغة الطبيعية للوصول إلى المعلومات والإجابة عن الأسئلة.',
          'تحليل البيانات وإنشاء التقارير آلياً وإرسال التنبيهات.',
          'يمكن إضافة تنفيذ إجراءات محددة عند الحاجة، وفق إعدادات النظام وصلاحيات المستخدمين.'
        ],
        deliv:'تطبيق جوال وويب مخصص مرتبط ببيانات شركتك الفعلية مع مساعد ذكي وصلاحيات أدوار.',
        note:'تحديث البيانات الفوري يعتمد على مصادر البيانات والتكاملات وإعدادات النظام لدى العميل.'
      },
      en:{
        title:'Custom applications & technology solutions',
        desc:'We build a business application tailored to each client’s activity and needs, connected to the company’s actual data according to the agreed integration settings.',
        scope:[
          'Viewing revenue, collections, profit and expenses.',
          'Presenting company data in summary and detailed reports.',
          'Notifications of important changes and events.',
          'A smart assistant that works in natural language to find information and answer questions.',
          'Automated data analysis, report generation and alerts.',
          'Specific actions can be added when needed, according to system settings and user permissions.'
        ],
        deliv:'Tailored business app connected to your actual data with AI assistant and role-based access.',
        note:'Real-time data updates depend on the data sources, integrations and system settings on the client side.'
      }
    },
    training:{
      code:'ENABLEMENT / 05',
      select:'تدريب لفريقي',
      ar:{
        title:'التدريب والتطوير',
        desc:'نقدم مسارين للتدريب: برامج منظمة بمحتوى وأهداف واضحة وشهادات إتمام، وتدريب عملي مخصص للشركات وفق احتياجاتها.',
        scope:[
          'الذكاء الاصطناعي في الأعمال اليومية والإدارة المالية.',
          'Excel المتقدم، Power BI، SQL، Python، وتحليل البيانات.',
          'إعداد التقارير ولوحات المعلومات.',
          'أتمتة سير العمل والعمليات.',
          'استخدام الذكاء الاصطناعي في الإدارة واتخاذ القرار.',
          'تطوير حلول الذكاء الاصطناعي داخل الشركات.'
        ],
        deliv:'برامج تدريبية عملية مع شهادات إتمام وتطبيق مباشر على ملفات وسير عمل الشركة.',
        tools:['Excel','Power BI','SQL','Python','AI'],
        note:''
      },
      en:{
        title:'Training & development',
        desc:'Two training tracks: structured programs with clear content, goals and completion certificates, and hands-on training tailored to each company.',
        scope:[
          'AI in everyday work and financial management.',
          'Advanced Excel, Power BI, SQL, Python, and data analysis.',
          'Building reports and dashboards.',
          'Automating workflows and operations.',
          'Using AI in management and decision-making.',
          'Developing AI solutions inside companies.'
        ],
        deliv:'Hands-on training programs with completion certificates tailored to company workflows.',
        tools:['Excel','Power BI','SQL','Python','AI'],
        note:''
      }
    },
    budget:{
      code:'PLANNING / 06',
      select:'موازنات وتخطيط مالي',
      ar:{
        title:'إعداد الموازنات والتخطيط المالي',
        desc:'نساعد الشركات على بناء موازنات مالية وتشغيلية تربط الأهداف بالتنفيذ والمتابعة.',
        scope:[
          'تقدير الإيرادات والمصروفات.',
          'إعداد الموازنات التشغيلية والمالية.',
          'تحديد الأهداف والمؤشرات المالية.',
          'مقارنة النتائج الفعلية بالمخطط وتحليل الانحرافات.'
        ],
        deliv:'نماذج موازنات تشغيلية ومالية وتقارير متابعة دورية لتحليل الانحرافات.',
        note:''
      },
      en:{
        title:'Budgeting & financial planning',
        desc:'We help companies build financial and operating budgets that tie goals to execution and follow-up.',
        scope:[
          'Estimating revenues and expenses.',
          'Preparing operating and financial budgets.',
          'Setting financial goals and indicators.',
          'Comparing actual results with plan and analyzing variances.'
        ],
        deliv:'Operating and financial budget models with periodic variance analysis reports.',
        note:''
      }
    }
  };

  var dlg=document.getElementById('svc-modal'),currentKey='finance',lastFocus=null;
  if(!dlg)return;
  var dk=document.getElementById('dlg-k'),dt=document.getElementById('dlg-title'),dd=document.getElementById('dlg-desc'),
      dl=document.getElementById('dlg-list'),dv=document.getElementById('dlg-deliv'),dtools=document.getElementById('dlg-tools'),
      dn=document.getElementById('dlg-note'),dcta=document.getElementById('dlg-cta'),dwa=document.getElementById('dlg-wa'),
      dsl=document.getElementById('dlg-scope-lbl'),ddl=document.getElementById('dlg-deliv-lbl');

  function render(key){
    currentKey=key;
    var item=SVC[key];if(!item)return;
    var en=document.documentElement.lang==='en';
    var copy=en?item.en:item.ar;
    dk.textContent='AUDIRA / '+item.code;
    dt.textContent=copy.title;
    dd.textContent=copy.desc;
    dsl.textContent=en?'Scope of work':'نطاق العمل';
    ddl.textContent=en?'Expected deliverables':'المخرجات المتوقعة';
    dcta.textContent=en?'Discuss this service with us':'ناقش هذه الخدمة معنا';
    dwa.textContent=en?'Chat on WhatsApp':'تواصل عبر واتساب';
    dl.innerHTML='';
    copy.scope.forEach(function(s){var li=document.createElement('li');li.textContent=s;dl.appendChild(li)});
    dv.textContent=copy.deliv;
    dtools.innerHTML='';
    if(item.tools){item.tools.forEach(function(t){var sp=document.createElement('span');sp.textContent=t;dtools.appendChild(sp)})}
    if(copy.note){dn.textContent=copy.note;dn.hidden=false}else{dn.hidden=true}
    var msg=en?('Hello AUDIRA, I would like to discuss: '+copy.title):('مرحبًا أوديرا، أرغب في مناقشة خدمة: '+copy.title);
    dwa.href='https://wa.me/201020837672?text='+encodeURIComponent(msg);
  }

  function openModal(key,trigger){
    lastFocus=trigger||document.activeElement;
    render(key);
    if(typeof dlg.showModal==='function')dlg.showModal();
    else dlg.setAttribute('open','');
  }
  function closeModal(){
    if(typeof dlg.close==='function')dlg.close();
    else dlg.removeAttribute('open');
    if(lastFocus&&lastFocus.focus)lastFocus.focus();
  }

  [].forEach.call(document.querySelectorAll('.svc-card'),function(card){
    card.addEventListener('click',function(){openModal(card.getAttribute('data-svc'),card)});
    card.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();openModal(card.getAttribute('data-svc'),card)}});
  });
  document.getElementById('dlg-close').addEventListener('click',closeModal);
  dlg.addEventListener('click',function(e){if(e.target===dlg)closeModal()});
  dcta.addEventListener('click',function(){
    var item=SVC[currentKey];
    closeModal();
    var sel=document.getElementById('f4');
    if(sel&&item){
      sel.value=item.select;sel.dispatchEvent(new Event('change'));
      var ct=document.getElementById('contact');
      if(ct){ct.scrollIntoView({behavior:'smooth'});return}
    }
    window.location.href='contact.html?service='+encodeURIComponent(currentKey);
  });
  window.addEventListener('langchange',function(){if(dlg.open)render(currentKey)});
})();

/* Theme, Form & URL Query Pre-select */
(function(){
  var d=document.documentElement,t=null;
  try{t=localStorage.getItem('audira-theme')}catch(e){}
  if(!t)t=(window.matchMedia&&matchMedia('(prefers-color-scheme: light)').matches)?'light':'dark';
  function set(v){
    d.setAttribute('data-theme',v);
    var mc=document.querySelector('meta[name="theme-color"]');
    if(mc)mc.setAttribute('content',v==='light'?'#F6F4EE':'#0A0E18');
    try{localStorage.setItem('audira-theme',v)}catch(e){}
    window.dispatchEvent(new Event('themechange'));
  }
  set(t);
  [].forEach.call(document.querySelectorAll('.tg'),function(b){b.addEventListener('click',function(){set(d.getAttribute('data-theme')==='light'?'dark':'light')})});

  var cf=document.getElementById('cform');
  if(cf){
    var MAP={finance:'الإدارة المالية والمحاسبية',tax:'خدمات ضريبية',analytics:'تحليل بيانات وذكاء أعمال',app:'تطبيق أو حل مخصص',training:'تدريب لفريقي',budget:'موازنات وتخطيط مالي'};
    try{
      var qp=new URLSearchParams(window.location.search).get('service');
      var selEl=document.getElementById('f4');
      if(qp&&MAP[qp]&&selEl)selEl.value=MAP[qp];
    }catch(e){}
    var fe=document.getElementById('ferr'),f=['f1','f2','f3','f4','f5'].map(function(i){return document.getElementById(i)}),m=document.getElementById('fml'),waUrl='';
    function up(){
      var n=f[0].value.trim(),c=f[1].value.trim(),k=f[2].value.trim(),s=f[3].value,x=f[4].value.trim(),E=d.lang=='en';
      var lines=[E?'Hello AUDIRA,':'مرحبًا أوديرا،'];
      if(n)lines.push(E?('I am '+n+(c?' from '+c:'')):('أنا '+n+(c?' من '+c:'')));
      lines.push((E?'I need: ':'أحتاج إلى: ')+s+'.');
      if(x)lines.push(x);if(k)lines.push((E?'Contact: ':'للتواصل: ')+k);
      waUrl="https://wa.me/201020837672?text="+encodeURIComponent(lines.join('\n'));
      if(fe&&fe.classList.contains('on')&&!fe.dataset.ok){
        if(n&&k){fe.classList.remove('on');fe.textContent=''}
        else{fe.textContent=E?'Please enter your name and phone or email first.':'يرجى كتابة الاسم ورقم الهاتف أو الإيميل أولاً.'}
      }
    }
    function showMsg(txt,ok){if(!fe)return;fe.textContent=txt;fe.style.color=ok?'#22c55e':'';if(ok){fe.dataset.ok='1'}else{delete fe.dataset.ok}fe.classList.add('on')}
    function valid(){var E=d.lang=='en';if(!f[0].value.trim()||!f[2].value.trim()){showMsg(E?'Please enter your name and phone or email first.':'يرجى كتابة الاسم ورقم الهاتف أو الإيميل أولاً.',false);(!f[0].value.trim()?f[0]:f[2]).focus();return false}return true}
    cf.addEventListener('submit',function(e){e.preventDefault();if(!valid())return;up();window.open(waUrl,'_blank','noopener')});
    if(m)m.addEventListener('click',function(){
      if(!valid())return;
      var E=d.lang=='en',n=f[0].value.trim(),c=f[1].value.trim(),k=f[2].value.trim(),s=f[3].value,x=f[4].value.trim(),origTxt=m.textContent;
      m.disabled=true;m.textContent=E?'Sending...':'جاري الإرسال...';
      fetch('https://formsubmit.co/ajax/audiraeg@audiraeg.com',{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify({name:n,company:c||'-',contact:k,service:s,message:x||'-',_subject:(E?'Consultation request - ':'طلب استشارة - ')+s,_template:'table'})})
      .then(function(r){if(!r.ok)throw new Error(r.status);return r.json()})
      .then(function(){showMsg(E?'Your message was sent successfully! We will contact you soon.':'تم إرسال رسالتك بنجاح! سنتواصل معك قريباً.',true);cf.reset();up()})
      .catch(function(){showMsg(E?'Could not send automatically. Please try again or contact us on WhatsApp.':'تعذر الإرسال التلقائي. يرجى المحاولة مرة أخرى أو التواصل عبر واتساب.',false)})
      .finally(function(){m.disabled=false;m.textContent=origTxt});
    });
    f.forEach(function(e){if(e){e.addEventListener('input',up);e.addEventListener('change',up)}});
    window.addEventListener('langchange',up);up();
  }
})();

/* Bilingual AR/EN Dictionary */
(function(){
  var EN={
    "الذكاء المالي والتكنولوجيا":"Financial Intelligence & Technology",
    "الرئيسية":"Home",
    "خدماتنا":"Services",
    "من نحن والتعاون":"About & Models",
    "تواصل معنا":"Contact",
    "احجز استشارة مجانية":"Book a free consultation",
    "AUDIRA · أوديرا":"AUDIRA",
    "الأرقام كثيرة.":"Numbers are plentiful.",
    "الوضوح":"Clarity",
    "هو الناقص.":"is what is missing.",
    "نساعد الشركات على تنظيم الإدارة المالية، وفهم البيانات، وتطوير الحلول التقنية، وتوظيف الذكاء الاصطناعي لدعم الأداء واتخاذ القرار. مصر ودول مجلس التعاون الخليجي.":"We help companies organize financial management, understand their data, build technology solutions and use AI to support performance and decisions. Egypt and the GCC.",
    "استعرض خدماتنا ↓":"Explore our services ↓",
    "01 · الإدارة المالية والمحاسبية":"01 · Financial management & accounting",
    "نظام مالي منظم":"An organized financial system",
    "إدارة وتنظيم العمليات والسجلات المالية، والتقارير، والتدفقات النقدية، والرقابة.":"Managing financial operations and records, reporting, cash flow and controls.",
    "02 · الخدمات والاستشارات الضريبية":"02 · Tax services & advisory",
    "التزامات في موعدها":"Obligations on time",
    "إعداد الإقرارات ومتابعة الالتزامات والإجراءات الضريبية وفق المتطلبات المحلية.":"Preparing returns and tracking tax obligations and procedures under local requirements.",
    "03 · تحليل البيانات وذكاء الأعمال":"03 · Data analytics & business intelligence",
    "بيانات تتحول إلى رؤية":"Data turned into insight",
    "تقارير ولوحات معلومات ومؤشرات تدعم الإدارة في متابعة الأداء وفهم الاتجاهات.":"Reports, dashboards and indicators that help management track performance and understand trends.",
    "04 · التطبيقات والحلول المخصصة":"04 · Custom applications & solutions",
    "تطبيق مصمم لشركتك":"An app built for your company",
    "تقارير وتنبيهات بالتغيرات المهمة، ومساعد ذكي يجيب عن أسئلتك بلغتك.":"Reports and alerts on important changes, and a smart assistant that answers your questions in your language.",
    "05 + 06 · التدريب والتخطيط":"05 + 06 · Training & planning",
    "فرق أقوى وخطط أوضح":"Stronger teams, clearer plans",
    "05 التدريب والتطوير:":"05 Training and development:",
    "برامج منظمة بشهادات إتمام وتدريب عملي مخصص للشركات.":"Structured programs with completion certificates, and hands-on training tailored to companies.",
    "06 الموازنات والتخطيط المالي:":"06 Budgeting and financial planning:",
    "تقدير الإيرادات والمصروفات وتحليل الانحرافات.":"Estimating revenues and expenses and analyzing variances.",
    "نخدم مصر ودول مجلس التعاون الخليجي.":"We serve Egypt and the GCC countries.",
    "مرّر للأسفل":"Scroll down",
    "ستة مسارات. رؤية واحدة متكاملة.":"Six tracks. One integrated vision.",
    "ست خدمات مترابطة، يمكن الاستفادة منها بشكل مستقل أو ضمن نطاق تعاون متكامل.":"Six connected services, available on their own or as part of an integrated engagement.",
    "عرض صفحة الخدمات الكاملة":"View full services page",
    "استكشف الخدمة":"Explore service",
    "الإدارة المالية والمحاسبية":"Financial management & accounting",
    "نقدم خدمات المحاسبة والمالية للشركات، ويمكن تحديد نطاق الإدارة وفق طبيعة النشاط وحجم العمليات.":"We provide accounting and finance services for companies, with the scope set by the nature of the business and the volume of operations.",
    "الخدمات والاستشارات الضريبية":"Tax services & advisory",
    "نساند العملاء في تنظيم ملفاتهم والتزاماتهم الضريبية ومتابعة الإجراءات ذات الصلة.":"We support clients in organizing their tax files and obligations and following the related procedures.",
    "تحليل البيانات وذكاء الأعمال":"Data analytics & business intelligence",
    "نحوّل بيانات الشركة إلى تحليلات وتقارير تساعد الإدارة على متابعة الأداء وفهم الاتجاهات.":"We turn company data into analysis and reports that help management track performance and understand trends.",
    "التطبيقات والحلول التقنية المخصصة":"Custom applications & technology solutions",
    "نطور تطبيق أعمال مخصصاً لكل عميل وفق نشاطه واحتياجاته، ويرتبط ببيانات الشركة الفعلية.":"We build a business application tailored to each client's activity and needs, connected to actual company data.",
    "التدريب والتطوير":"Training & development",
    "برامج منظمة بمحتوى وأهداف واضحة وشهادات إتمام، وتدريب عملي مخصص للشركات.":"Structured programs with clear content, goals and completion certificates, and tailored hands-on training.",
    "إعداد الموازنات والتخطيط المالي":"Budgeting & financial planning",
    "نساعد الشركات على بناء موازنات مالية وتشغيلية تربط الأهداف بالتنفيذ والمتابعة.":"We help companies build financial and operating budgets that tie goals to execution and follow-up.",
    "تكنولوجيا مصممة لنشاطك":"Technology built for your business",
    "بيانات شركتك، في جيبك.":"Your company data, in your pocket.",
    "نطور تطبيق جوال مخصص لكل شركة وفق طبيعة نشاطها واحتياجاتها، ويرتبط ببياناتها الفعلية من خلال التكاملات المتاحة. يمنح الإدارة وصولاً واضحاً للمؤشرات والتقارير، مع مساعد ذكي يفهم الأسئلة باللغة الطبيعية.":"We build a custom mobile business app for each company tailored to its operations and connected to its actual data via available integrations. Management gets clear access to KPIs and reports, with a smart assistant that understands natural-language questions.",
    "متابعة الإيرادات والتحصيلات والمصروفات":"Track revenue, collections & expenses",
    "عرض الأرباح ومؤشرات الأداء":"View profit & performance KPIs",
    "تقارير تفصيلية ومجمعة":"Detailed & summary reports",
    "تنبيهات عند التغيرات المهمة":"Alerts on important changes",
    "مساعد AI للإجابة والتحليل":"AI assistant for answers & analysis",
    "صلاحيات حسب أدوار المستخدمين":"Role-based user permissions",
    "ناقش تطبيق شركتك":"Discuss your company app",
    "SMART NOTIFICATIONS":"SMART NOTIFICATIONS",
    "مؤشر أداء جديد":"New performance insight",
    "راجع تغيراً مهماً في هامش التشغيل هذا الأسبوع":"Review an important operating margin change this week",
    "تقرير مجدول جاهز":"Scheduled report ready",
    "تم إصدار ملخص التدفقات النقدية الشهري للإدارة":"Monthly cash flow summary published for management",
    "اسأل المساعد الذكي":"Ask your AI assistant",
    "احصل على إجابات فورية وتحليل من بياناتك بلغتك":"Get instant answers and analysis from your data",
    "BUSINESS INTELLIGENCE":"BUSINESS INTELLIGENCE",
    "نظرة عامة":"Overview",
    "تحليل البنود":"Analysis",
    "متابعة السيولة":"Monitor",
    "مؤشرات الربح":"Insights",
    "اطرح أي سؤال حول إيرادات أو مصروفات شركتك...":"Ask any question about your company revenue or expenses...",
    "مصر":"Egypt",
    "دول مجلس التعاون الخليجي":"GCC countries",
    "من نحن":"About us",
    "من نحن ونماذج التعاون":"About & Engagement Models",
    "نجمع بين الخبرة المالية والقدرات التقنية والتدريبية لتقديم حلول مترابطة.":"We combine financial expertise with technology and training capabilities to deliver connected solutions.",
    "AUDIRA مجموعة للذكاء المالي والتكنولوجيا، تخدم الشركات في مصر ودول مجلس التعاون الخليجي.":"AUDIRA is a financial intelligence and technology group serving companies in Egypt and the GCC.",
    "[نص تجريبي لقصة التأسيس: متى بدأت أوديرا، ولماذا، وما الذي رأيتَه في السوق ودفعك لإنشائها. يرجى كتابته بكلماتك.]":"[Placeholder for the founding story: when AUDIRA started, why, and what you saw in the market that led you to create it. Please write it in your own words.]",
    "خبرات فريق AUDIRA":"The AUDIRA team's expertise",
    "يجمع الفريق بين تخصصات مالية ومحاسبية وتحليلية وتقنية وتدريبية، بما يتيح معالجة التحديات من أكثر من زاوية.":"The team combines financial, accounting, analytical, technical and training disciplines, so challenges can be approached from more than one angle.",
    "المحاسبة والإدارة المالية والمراجعة والتحليل المالي.":"Accounting, financial management, auditing and financial analysis.",
    "تحليل البيانات وذكاء الأعمال.":"Data analytics and business intelligence.",
    "البرمجة وتطوير التطبيقات والحلول التقنية.":"Programming and development of applications and technology solutions.",
    "الذكاء الاصطناعي وأتمتة العمليات والتدريب.":"AI, process automation and training.",
    "مزيج من المؤهلات المهنية ضمن الفريق، إلى جانب المهارات العملية في":"A mix of professional qualifications within the team, alongside hands-on skills in",
    "والذكاء الاصطناعي وتطوير التطبيقات:":"AI and application development:",
    "القطاعات التي نخدمها":"Sectors we serve",
    "خبرات في أنشطة اقتصادية متنوعة":"Experience across a range of business activities",
    "نكيّف الحلول وفق طبيعة كل نشاط.":"We adapt solutions to the nature of each business.",
    "الصناعة والتصنيع":"Industry & manufacturing",
    "التجارة والتوزيع":"Trade & distribution",
    "العقارات":"Real estate",
    "المقاولات والإنشاءات":"Contracting & construction",
    "الخدمات والشركات المهنية":"Services & professional firms",
    "الاستثمار":"Investment",
    "تأجير السيارات":"Car rental",
    "المطاعم والفنادق":"Restaurants & hotels",
    "الشركات الصغيرة والمتوسطة":"Small & medium enterprises",
    "الشركات الناشئة":"Startups",
    "لماذا أوديرا":"Why AUDIRA",
    "أرقام تجريبية: يرجى التأكيد قبل النشر":"Sample figures: please confirm before publishing",
    "ما يمكن قياسه نضعه أمامك":"What can be measured, we put in front of you",
    "خدمات مترابطة":"Connected services",
    "قطاعات نخدمها":"Sectors we serve",
    "شركة تعمل معنا":"Companies working with us",
    "متدرب في برامجنا":"Trainees in our programs",
    "«[نص شهادة العميل الأول: سطرين عن النتيجة التي حققتها أوديرا له.]»":"\"[First client testimonial: two lines about the result AUDIRA delivered for them.]\"",
    "[اسم العميل] · [المسمى] · [الشركة]":"[Client name] · [Title] · [Company]",
    "«[نص شهادة العميل الثاني.]»":"\"[Second client testimonial.]\"",
    "«[نص شهادة العميل الثالث.]»":"\"[Third client testimonial.]\"",
    "كل الأرقام والشهادات هنا نماذج للعرض فقط، وليست بيانات حقيقية. استبدلها ببياناتك قبل النشر.":"All figures and testimonials here are samples for display only, not real data. Replace them with your own before publishing.",
    "نماذج التعاون":"Engagement models",
    "الأسعار تجريبية: يرجى التأكيد قبل النشر":"Sample prices: please confirm before publishing",
    "نختار طريقة التعاون وفق نطاق العمل واحتياجاتك":"We choose the engagement model by scope of work and your needs",
    "اشتراك شهري":"Monthly subscription",
    "للخدمات المستمرة.":"For ongoing services.",
    "مشروع محدد":"Defined project",
    "بمخرجات ونطاق متفق عليه.":"With agreed deliverables and scope.",
    "شراكة سنوية":"Annual partnership",
    "طويلة الأجل.":"Long term.",
    "خدمات عند الطلب":"On-demand services",
    "حسب الحاجة.":"As needed.",
    "متابعة مستمرة":"Continuous follow-up",
    "يمكن أن يشمل التعاون تقارير أداء دورية، ودعماً فنياً، وتطويراً مستمراً للحلول، واستشارات مالية وإدارية وفق الاتفاق.":"An engagement can include periodic performance reports, technical support, continuous improvement of solutions, and financial and management advice as agreed.",
    "اسألنا عن النموذج المناسب":"Ask us which model fits",
    "الأسعار [XXX] علامات مكان، وليست عرضًا حقيقيًا. تُحدَّد الأسعار الفعلية قبل النشر.":"Prices shown as [XXX] are placeholders, not a real offer. Actual prices are set before publishing.",
    "الأسئلة الشائعة":"FAQ",
    "قبل أن تسأل، ربما تجد الجواب هنا":"Before you ask, you may find the answer here",
    "أين تعملون؟":"Where do you work?",
    "هل يمكن الاستفادة من خدمة واحدة فقط؟":"Can we use just one service?",
    "نعم. خدماتنا مترابطة، ويمكن الاستفادة منها بشكل مستقل أو ضمن نطاق تعاون متكامل.":"Yes. Our services are connected and can be used on their own or as part of an integrated engagement.",
    "ما الأدوات التي تعملون بها؟":"Which tools do you use?",
    "المتقدم،":"(advanced),",
    "وأدوات الذكاء الاصطناعي.":"and AI tools.",
    "هل التطبيق المخصص يعرض بياناتنا لحظة بلحظة؟":"Does the custom app show our data in real time?",
    "التطبيق يرتبط ببيانات الشركة بحسب إعدادات التكامل المتفق عليها. وتحديث البيانات الفوري يعتمد على مصادر البيانات والتكاملات وإعدادات النظام لديكم.":"The app connects to company data according to the agreed integration settings. Real-time updates depend on your data sources, integrations and system settings.",
    "هل تمثلونا أمام الجهات الضريبية؟":"Do you represent us before tax authorities?",
    "التمثيل يتم وفق التراخيص والاشتراطات المعمول بها في كل دولة. تقديم الخدمات الضريبية والتمثيل يخضع للقوانين ومتطلبات الترخيص والتفويض في الدولة المعنية.":"Representation is provided under the licenses and requirements applicable in each country. Tax services and representation are subject to the laws and the licensing and authorization requirements of the country concerned.",
    "كيف تُحدَّد الأسعار؟":"How is pricing set?",
    "نختار طريقة التعاون وفق نطاق العمل واحتياجاتك: اشتراك شهري أو مشروع محدد أو شراكة سنوية أو خدمات عند الطلب.":"We choose the engagement model by scope of work and your needs: monthly subscription, defined project, annual partnership or on-demand services.",
    "الخطوة التالية":"Next step",
    "لنبدأ بمحادثة":"Let's start a",
    "واضحة":"clear conversation",
    "شاركنا التحدي الحالي في شركتك — وسنقترح عليك نطاق العمل الأنسب في المحاسبة، التحليل المالي، أو الحلول التقنية.":"Share your current challenge — and we'll propose the best scope in accounting, financial analysis, or technology solutions.",
    "رد مباشر عبر واتساب أو البريد":"Direct reply via WhatsApp or email",
    "راسلنا على واتساب":"Message us on WhatsApp",
    "أو املأ نموذج التواصل":"Or fill the contact form",
    "ابدأ بمحادثة، والباقي يتضح":"Start with a conversation, the rest becomes clear",
    "أخبرنا عن شركتك وما تحتاجه، ونقترح عليك نطاق التعاون المناسب.":"Tell us about your company and what you need, and we'll suggest the right engagement.",
    "واتساب":"WhatsApp",
    "البريد الإلكتروني":"Email",
    "نخدم":"We serve",
    "الاسم":"Name",
    "الشركة":"Company",
    "رقم الهاتف أو الإيميل":"Phone or email",
    "أحتاج إلى":"I need",
    "استشارة مالية":"Financial consultation",
    "خدمات ضريبية":"Tax services",
    "تحليل بيانات وذكاء أعمال":"Data analytics & BI",
    "تطبيق أو حل مخصص":"Custom app or solution",
    "تدريب لفريقي":"Training for my team",
    "موازنات وتخطيط مالي":"Budgeting & financial planning",
    "رسالتك":"Message",
    "احجز استشارتك المجانية عبر واتساب":"Book your free consultation on WhatsApp",
    "أو عبر البريد":"Or via email",
    "يمكنك الإرسال مباشرة عبر البريد الإلكتروني أو فتح رسالة جاهزة في واتساب.":"You can send directly by email or open a pre-filled WhatsApp message.",
    "خدمات مالية وتقنية لشركات مصر ودول مجلس التعاون الخليجي.":"Financial and technology services for companies in Egypt and the GCC.",
    "الصفحة":"Pages",
    "الخدمات":"Services",
    "تواصل":"Contact",
    "التطبيقات المخصصة":"Custom apps",
    "الموازنات والتخطيط":"Budgeting & planning",
    "جميع الحقوق محفوظة":"All rights reserved"
  };
  var ATTR={
    "اسمك":"Your name",
    "اسم الشركة":"Company name",
    "للتواصل معك":"For us to reach you",
    "اكتب نبذة قصيرة عن شركتك وما تحتاجه":"Write a brief note about your company and what you need",
    "تبديل الوضع الليلي والنهاري":"Toggle dark/light mode",
    "الوضع الليلي / النهاري":"Dark / Light mode",
    "فتح القائمة":"Open menu",
    "العودة للأعلى":"Back to top",
    "إغلاق":"Close"
  };
  var d=document.documentElement,ob=document.getElementById('lgb'),orig=new WeakMap();
  function texts(){var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,null),a=[],n;while(n=w.nextNode()){var p=n.parentNode;if(p&&!/^(SCRIPT|STYLE)$/.test(p.nodeName)&&n.nodeValue.trim())a.push(n)}return a}
  function apply(l){
    var en=l==='en';
    texts().forEach(function(n){var o=orig.get(n);if(o===undefined){o=n.nodeValue;orig.set(n,o)}var k=o.trim();n.nodeValue=(en&&EN[k]!==undefined)?o.replace(k,function(){return EN[k]}):o});
    [].forEach.call(document.querySelectorAll('[placeholder],[aria-label],[title]'),function(e){['placeholder','aria-label','title'].forEach(function(a){if(!e.hasAttribute(a))return;var key='data-o-'+a;if(!e.hasAttribute(key))e.setAttribute(key,e.getAttribute(a));var o=e.getAttribute(key);e.setAttribute(a,en&&ATTR[o]?ATTR[o]:o)})});
    d.lang=en?'en':'ar';d.dir=en?'ltr':'rtl';
    if(ob){ob.textContent=en?'عربي':'EN';ob.setAttribute('aria-label',en?'التبديل إلى العربية':'Switch to English')}
    document.title=en?'AUDIRA | Financial Intelligence & Technology Group':'AUDIRA — Financial Intelligence & Technology Group';
    window.dispatchEvent(new Event('langchange'));
  }
  function set(l){try{localStorage.setItem('audira-lang',l)}catch(e){}apply(l)}
  if(ob)ob.addEventListener('click',function(){set(d.lang==='en'?'ar':'en')});
  var s=null;try{s=localStorage.getItem('audira-lang')}catch(e){}
  if(s==='en')apply('en');
})();

/* Intro, Scroll Progress, Background Particles, Mobile Nav & Back to Top */
(function(){
  try{
    var d=document.documentElement,el=document.getElementById('intro');
    if(el){
      var seen=false;try{seen=!!sessionStorage.getItem('audira_intro_seen')}catch(e){}
      if(seen||(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)){el.remove();d.classList.remove('introing')}
      else{
        try{sessionStorage.setItem('audira_intro_seen','1')}catch(e){}
        d.classList.add('introing');var done=false,T=[];
        function fin(){if(done)return;done=true;T.forEach(clearTimeout);el.removeEventListener('click',fin);window.removeEventListener('wheel',fin);window.removeEventListener('scroll',fin);window.removeEventListener('touchstart',fin);window.removeEventListener('keydown',fin);el.classList.add('out');d.classList.remove('introing');setTimeout(function(){el.remove()},420)}
        el.addEventListener('click',fin);window.addEventListener('wheel',fin,{passive:true});window.addEventListener('scroll',fin,{passive:true});window.addEventListener('touchstart',fin,{passive:true});window.addEventListener('keydown',fin);
        function an(n,kf,o){var e=document.getElementById(n);if(e&&e.animate)e.animate(kf,Object.assign({fill:'both',easing:'cubic-bezier(.2,.7,.2,1)'},o));else if(e)e.style.opacity=1}
        an('il5',[{opacity:0,transform:'translate(-14.8px,2.3px)'},{opacity:1,transform:'translate(-14.8px,0)'}],{duration:280,delay:50});
        an('il5',[{transform:'translate(-14.8px,0)'},{transform:'translate(0,0)'}],{duration:260,delay:360,composite:'replace'});
        for(var i=0;i<5;i++)an('il'+i,[{opacity:0,transform:'translateY(1.6px)'},{opacity:1,transform:'translateY(0)'}],{duration:240,delay:520+65*i});
        var sb=el.querySelector('.isub');if(sb&&sb.animate)sb.animate([{opacity:0,transform:'translateY(8px)'},{opacity:1,transform:'none'}],{duration:280,delay:850,fill:'both',easing:'ease-out'});else if(sb)sb.style.opacity=1;
        T.push(setTimeout(fin,1500));
      }
    }
  }catch(e){}

  var sp=document.createElement('div');sp.id='sp';sp.setAttribute('aria-hidden','true');document.body.appendChild(sp);
  var b=document.querySelector('.bar'),bt=document.getElementById('btt');
  function onScroll(){
    var de=document.documentElement,y=window.pageYOffset||de.scrollTop||0,m=(de.scrollHeight-innerHeight)||1;
    sp.style.transform='scaleX('+Math.max(0,Math.min(1,y/m))+')';
    if(b)b.classList.toggle('sc',y>30);
    if(bt)bt.classList.toggle('on',y>600);
  }
  addEventListener('scroll',onScroll,{passive:true});onScroll();
  if(bt)bt.addEventListener('click',function(){window.scrollTo({top:0,behavior:'smooth'})});

  var mb=document.getElementById('mbt'),mn=document.getElementById('mnav');
  if(mb&&mn){
    function tog(open){var o=typeof open==='boolean'?open:mn.hasAttribute('hidden');if(o)mn.removeAttribute('hidden');else mn.setAttribute('hidden','');mb.setAttribute('aria-expanded',o?'true':'false')}
    mb.addEventListener('click',function(e){e.stopPropagation();tog()});
    mn.addEventListener('click',function(e){if(e.target.closest('a'))tog(false)});
    document.addEventListener('click',function(e){if(!mn.hasAttribute('hidden')&&!mn.contains(e.target)&&e.target!==mb)tog(false)});
    document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!mn.hasAttribute('hidden')){tog(false);mb.focus()}});
  }

  try{
    var c=document.getElementById('pf');if(c&&c.getContext){
      document.body.appendChild(c);
      var x=c.getContext('2d'),P=[],W=0,H=0,dpr=Math.min(2,devicePixelRatio||1),mx=-9e3,my=-9e3,mt=0,coarse=matchMedia('(pointer:coarse)').matches,rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
      function init(){W=innerWidth;H=innerHeight;c.style.width=W+'px';c.style.height=H+'px';c.width=W*dpr;c.height=H*dpr;x.setTransform(dpr,0,0,dpr,0,0);P=[];var g=W<700?108:112,cols=Math.ceil(W/g)+1,rows=Math.ceil(H/g)+1;for(var i=0;i<cols;i++)for(var j=0;j<rows;j++){var hx=i*g+(Math.random()-.5)*g*.95,hy=j*g+(Math.random()-.5)*g*.95;P.push({hx:hx,hy:hy,x:hx,y:hy,vx:0,vy:0,s:.65+Math.random()*.7,a:.18+Math.random()*.2})}}
      function pos(e){var r=c.getBoundingClientRect();mx=e.clientX-r.left;my=e.clientY-r.top;mt=performance.now()}
      addEventListener('mousemove',pos);addEventListener('touchmove',function(e){if(e.touches[0])pos(e.touches[0])},{passive:true});addEventListener('resize',init);
      function isL(){return document.documentElement.getAttribute('data-theme')==='light'}function col(){return isL()?'140,100,15':'217,178,78'}
      var R=150,t0=performance.now();
      function f(now){requestAnimationFrame(f);if(document.hidden||document.getElementById('intro'))return;var cc=col(),px=mx,py=my;if(now-mt>2500){var t=(now-t0)/1000;px=W*(.5+.32*Math.sin(t*.35));py=H*(.5+.28*Math.cos(t*.27));R=coarse?110:90}else R=150;x.clearRect(0,0,W,H);for(var i=0;i<P.length;i++){var p=P[i],dx=p.x-px,dy=p.y-py,d2=dx*dx+dy*dy;if(d2<R*R&&d2>.01){var dd=Math.sqrt(d2),k=(1-dd/R);k=k*k*7;p.vx+=dx/dd*k;p.vy+=dy/dd*k}p.vx+=(p.hx-p.x)*.035;p.vy+=(p.hy-p.y)*.035;p.vx*=.86;p.vy*=.86;p.x+=p.vx;p.y+=p.vy;if(p.y<76)continue;var dsp=Math.min(1,Math.hypot(p.x-p.hx,p.y-p.hy)/40);var al=isL()?Math.min(.72,p.a*1.75+dsp*.28):(p.a+dsp*.22);x.fillStyle='rgba('+cc+','+al+')';x.beginPath();x.arc(p.x,p.y,p.s*(1+dsp*.4),0,6.283);x.fill()}}
      init();if(!rm)requestAnimationFrame(f);
    }
  }catch(e){}
})();
