const businesses = [
  {
    id: 1,
    name: "Axuraa",
    meaning: "محور القوة والتأثير = Aura + Axis",
    icon: "🚀",
    stories: [
      {
        title: "First Vision",
        icon: "💡",
        content:
          "السرعة مش بس في الكود، السرعة في الرؤية. أكسورا هي محور التوازن بين السرعة والدقة، بين الجمال والكفاءة، بين الذكاء والنتيجة. المحور المضيء اللي بيدور حواليه الابتكار. إحنا بنبني حلول مش بس فعالة، لكن تلهم وتعيش",
      },
      {
        title: "Second Vision",
        icon: "🔥",
        content:
          "كل علامة عظيمة ليها محور… وكل محور ليه هالة. أكسورا هو المكان اللى تلتقي فيه القوة بالتأثير. نخلق استراتيجيات بحلول برمجية تدور حول “محورك” الحقيقي — قيمتك، رسالتك، وهويتك. من أول نظرة، الناس هتحس بطاقة علامتك. أكسورا: محورك. هالتك. تأثيرك.",
      },
    ],
  },
  {
    id: 2,
    name: "Tectraa",
    meaning: "عصر التكنولوجيا = Tech + Era",
    icon: "🚀",
    stories: [
      {
        title: "First Vision",
        icon: "💡",
        content:
          "إحنا مش مجرد جزء من عصرالتكنولوجيا … إحنا اللي بنصنعه. تكترا يعني البداية الحقيقية لعصر جديد بيقوم على الذكاء، السرعة، والإبداع. إحنا بنحوّل الفكرة لكود، والكود لحياة. من أول نقطة في مشروعك، بنرسم الطريق بخبرة ورؤية،لأننا مش بنتبع التطور .. إحنا الـعصر اللي كل التطور بيدور حواليها",
      },
      {
        title: "Second Vision",
        icon: "🔥",
        content:
          "كل جيل ليه ثورته… إحنا جيل التكنولوجيا. في عالم السرعة، الشركات اللى بتتأخر ثانية، بتخسر سنة. من هنا وُلدت تكترا — العلامة اللى بتقود مؤسسات العصر الرقمي بخطط تحول ذكية، تصنع المستقبل بدل ما تستناه. نخلق الحلول مش عشان نواكب، لكن عشان نسبق. تكترا: لأن التكنولوجيا مش أداة… دي طريقة حياة.",
      },
    ],
  },
  {
    id: 3,
    name: "Reqnova",
    meaning:
      "Nova = new star (نجم جديد يرمز لي الابتكار و الوضوح) & Req = Requirements (متطلبات)",
    icon: "🚀",
    stories: [
      {
        title: "First Vision",
        icon: "💡",
        content:
          "من كل احتياج بيبدأ حلم، و من كل حلم بنخلق انفجار جديد من الحلول. ريكنوفا هي شرارة البداية لأي مشروع بيدور على انطلاقة تكنولوجية بتحول الطلبات العادية لتجارب استثنائية، وبنخلي البرمجة مش مجرد تنفيذ، لكن طاقة من الابتكار تنفجر في كل تفصيلة.",
      },
      {
        title: "Second Vision",
        icon: "🔥",
        content:
          "في سماء مزدحمة بالأفكار، بيظهر نجم جديد يغيّر اتجاه اللعبة. ريكنوفا هو الاسم اللى بيجمع بين الوضوح والابتكار. بنبدأ من فهم “المتطلبات” وبتوهج فكر “النجم الجديد” نخلق حلول تفتح الطريق. ريكنوفا: نجم الابتكار اللى بيقودك من الفكرة للإنجاز.",
      },
    ],
  },
  {
    id: 4,
    name: "Scruvate",
    meaning: "Scru = Scrum (منهجية Agile) & Vate = Innovate (ابتكار)",
    icon: "🚀",
    stories: [
      {
        title: "First Vision",
        icon: "💡",
        content:
          "في عالم الـآجيل، السر مش في السرعة… السر في التناسق. سكروفيت بتجمع روح الـآجيل مع طاقة الابتكار. نظم، ابتكر، نفّذ — كلها بخط واحد متصل. نساعد العملاء تحول الفوضى إلى إنجاز، والفكرة إلى منتج. سكروفيت: لأن الإبداع محتاج نظام،والنظام محتاج إبداع.",
      },
      {
        title: "Second Vision",
        icon: "🔥",
        content:
          "في عالم بيجري بسرعات مجنونة،سكروفيت هي الشركة اللي بتربط كل حاجة ببعضها بإتقان. اسمنا يشير اننا نبتكر، لكن بإحكام. وبنقدم حلول ذكية مش بس تشتغل،لكن تفضل ثابتة، متينة، ومتطورة. سكروفيت… التفاصيل الصغيرة اللي بتبني الفرق الكبير.",
      },
    ],
  },

  {
    id: 5,
    name: "Quirenet",
    meaning: "Net = Network (الشبكة) & Quire = Requirements (متطلبات)",
    icon: "🚀",
    stories: [
      {
        title: "First Vision",
        icon: "💡",
        content:
          "كل مشروع ناجح بدأ بسؤال بسيط: “إيه المطلوب؟” لكن الفارق الحقيقي بيحصل لما تلاقي شبكة تفهم متطلباتك قبل ما تقولها. هنا بيبدأ دور كويرينت — شبكة حلول تفهم احتياجاتك، وتحولها إلى واقع رقمي متكامل. من المتطلبات إلى الإنجاز… خطوة واحدة مع كويرينت",
      },
      {
        title: "Second Vision",
        icon: "🔥",
        content:
          "كل فكرة هي سؤال، وكل سؤال محتاج شبكة إجابة ذكية. كويرينت هي شبكة من العقول اللي بتحول الأسئلة الصعبة لحلول عملية بنربط الناس بالتكنولوجيا اللي تفهمهم، وبنخلق أفكار للمشاريع مرنة تتفاعل، تتعلم، وتطور نفسها باستمرار. في كويرينت… إحنا بنحول كل ليه؟ إلى إزاي!",
      },
    ],
  },

  {
    id: 6,
    name: "BIVACS | BIVURA",
    meaning: "Bold – Innovative – Visionary – Agile – Confidence – Support",
    icon: "🚀",
    stories: [
      {
        title: "First Vision",
        icon: "💡",
        content:
          "في عالم مليان ضوضاء، الشركات الجريئة هي اللى بتتسمع. بيفاكس | بيفورا مش مجرد اسم — ده ميثاق. الجُرأة في الرؤية، الابتكار في الفكرة، السرعة في التنفيذ، والثقة في الدعم. بنقف جنب عملائنا مش كمورد خدمة، لكن كشريك في النمو ",
      },
    ],
  },
];

function toggleStories(id) {
  const item = document.getElementById(`business-${id}`);
  const allItems = document.querySelectorAll(".business-item");

  allItems.forEach((el) => {
    if (el.id !== `business-${id}` && el.classList.contains("expanded")) {
      el.classList.remove("expanded");
    }
  });

  item.classList.toggle("expanded");
}

function renderBusinesses() {
  const container = document.getElementById("businessContainer");

  container.innerHTML = businesses
    .map(
      (business, index) => `
        <div class="business-item" id="business-${business.id}">
            <div class="business-header" onclick="toggleStories(${
              business.id
            })">
                <div class="business-number">Business ${String(
                  index + 1
                ).padStart(2, "0")}</div>
                <h2 class="business-name">
                    <span class="icon">${business.icon}</span>
                    ${business.name}
                </h2>
                <p class="business-meaning">${business.meaning}</p>
                <button class="toggle-btn">
                    <span>Discover Stories</span>
                    <span class="arrow">↓</span>
                </button>
            </div>
            
            <div class="stories-wrapper">
                <div class="stories-content">
                    <h3 class="stories-title">
                        <span>📖</span>
                        Origin Stories
                    </h3>
                    ${business.stories
                      .map(
                        (story, storyIndex) => `
                        <div class="story-card">
                            <div class="story-number">Story ${
                              storyIndex + 1
                            }</div>
                            <h4 class="story-title">
                                <span>${story.icon}</span>
                                ${story.title}
                            </h4>
                            <p class="story-content">${story.content}</p>
                        </div>
                        ${
                          storyIndex < business.stories.length - 1
                            ? '<div class="divider"></div>'
                            : ""
                        }
                    `
                      )
                      .join("")}
                </div>
            </div>
        </div>
    `
    )
    .join("");
}

renderBusinesses();
