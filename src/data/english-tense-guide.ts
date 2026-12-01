type Use = { meaning: string; example: string };
export type TenseGuide = {
  title: string;
  forms: [string, string, string];
  uses: Use[];
  timeWords: string;
  compare: [string, string, string][];
  remember: string;
};
export const tenseGuides: Record<string, TenseGuide> = {
  "present-simple": {
    title: "Present simple",
    forms: [
      "I/you/we/they + V; he/she/it + V-s/es",
      "S + do/does not + V",
      "Do/Does + S + V?",
    ],
    uses: [
      {
        meaning: "Habits and routines",
        example: "Mai walks to school every day.",
      },
      { meaning: "Facts and states", example: "My uncle owns a small shop." },
      {
        meaning: "Timetables",
        example: "The next bus leaves at 7:30 tomorrow.",
      },
    ],
    timeWords: "usually · often · sometimes · never · every day",
    compare: [
      [
        "I work from home.",
        "A normal routine.",
        "I am working from home this week. → A temporary situation.",
      ],
      [
        "Does she work here?",
        "Does carries the -s.",
        "Not: Does she works here?",
      ],
    ],
    remember:
      "After -s, -sh, -ch and -x, usually add -es: passes, washes, watches, fixes. Go → goes; do → does. Consonant + y becomes -ies: studies. Have becomes has.",
  },
  "present-continuous": {
    title: "Present continuous",
    forms: [
      "S + am/is/are + V-ing",
      "S + am/is/are not + V-ing",
      "Am/Is/Are + S + V-ing?",
    ],
    uses: [
      {
        meaning: "An action happening now",
        example: "Please wait. I am sending the file.",
      },
      {
        meaning: "A temporary situation around now",
        example: "She is staying with her aunt this month.",
      },
      {
        meaning: "A changing situation",
        example: "The weather is getting warmer.",
      },
      {
        meaning: "A future arrangement",
        example: "We are meeting our tutor at two tomorrow.",
      },
    ],
    timeWords: "now · at the moment · this week · these days",
    compare: [
      [
        "I think this answer is right.",
        "Think = believe: a state.",
        "I am thinking about the question. → Think = consider: an activity.",
      ],
      [
        "She is always losing her keys!",
        "A repeated action that annoys the speaker.",
        "She always carries a spare key. → A neutral habit.",
      ],
    ],
    remember:
      "Usually use simple forms with know, believe, need and own. For -ing: make → making; run → running; lie → lying.",
  },
  "present-perfect": {
    title: "Present perfect",
    forms: ["S + have/has + V3", "S + have/has not + V3", "Have/Has + S + V3?"],
    uses: [
      {
        meaning: "Experience up to now",
        example: "Have you ever tried making bread?",
      },
      {
        meaning: "A past action with a result now",
        example: "I have lost my keys, so I cannot get in.",
      },
      {
        meaning: "A state continuing until now",
        example: "We have known each other for ten years.",
      },
      {
        meaning: "Results in an unfinished period",
        example: "She has answered six emails so far today.",
      },
    ],
    timeWords: "ever · never · already · yet · just · so far · since · for",
    compare: [
      [
        "I have visited Hue.",
        "An experience; no finished past time is given.",
        "I visited Hue last year. → A finished past event.",
      ],
      [
        "She has been to the library.",
        "She went and returned.",
        "She has gone to the library. → She has not returned yet.",
      ],
    ],
    remember:
      "Use yet in questions and negatives. Already usually goes before V3. Do not use a finished time such as yesterday with the present perfect.",
  },
  "present-perfect-continuous": {
    title: "Present perfect continuous",
    forms: [
      "S + have/has been + V-ing",
      "S + have/has not been + V-ing",
      "Have/Has + S + been + V-ing?",
    ],
    uses: [
      {
        meaning: "An activity continuing until now",
        example: "I have been studying since nine.",
      },
      {
        meaning: "A recent activity explaining a result",
        example: "Her hands are dirty because she has been gardening.",
      },
      {
        meaning: "Repeated activity during a period",
        example: "We have been practising every evening this week.",
      },
    ],
    timeWords: "for an hour · since Monday · all morning · lately · recently",
    compare: [
      [
        "I have written three emails.",
        "Focus on the completed number.",
        "I have been writing emails. → Focus on the activity.",
      ],
      [
        "We have known her for years.",
        "Know describes a state.",
        "Not: We have been knowing her for years.",
      ],
    ],
    remember:
      "This form does not always mean the activity is still happening. It may have just stopped. For and since can also appear with the present perfect simple.",
  },
  "past-simple": {
    title: "Past simple",
    forms: [
      "S + V2; be: S + was/were",
      "S + did not + V; be: S + was/were not",
      "Did + S + V?; be: Was/Were + S?",
    ],
    uses: [
      {
        meaning: "A finished past event",
        example: "We visited the museum last Saturday.",
      },
      {
        meaning: "A sequence of past actions",
        example: "She opened the door, sat down and called her friend.",
      },
      {
        meaning: "A past habit or state",
        example: "As a child, I played outside every afternoon.",
      },
    ],
    timeWords: "yesterday · last week · two days ago · in 2020",
    compare: [
      [
        "Did you go? / I did not go.",
        "After did, use the base verb.",
        "Not: Did you went?",
      ],
      [
        "I lived there for two years.",
        "The time living there belongs to the past.",
        "I live there. → The speaker lives there now.",
      ],
    ],
    remember:
      "Be is different: I/he/she/it was; you/we/they were. Ask Was she ready? or Were they ready? without did.",
  },
  "past-continuous": {
    title: "Past continuous",
    forms: [
      "S + was/were + V-ing",
      "S + was/were not + V-ing",
      "Was/Were + S + V-ing?",
    ],
    uses: [
      {
        meaning: "In progress at a past moment",
        example: "At eight last night, I was cooking.",
      },
      {
        meaning: "Background to a shorter event",
        example: "I was reading when the lights went out.",
      },
      {
        meaning: "Two activities happening together",
        example: "While I was washing up, my brother was drying the plates.",
      },
    ],
    timeWords: "at eight last night · while · when · all evening",
    compare: [
      [
        "When I arrived, they were eating.",
        "The meal was already in progress.",
        "When I arrived, they started eating. → The meal started after I arrived.",
      ],
    ],
    remember:
      "When and while help connect events, but meaning decides the tense. They do not automatically require one particular form.",
  },
  "past-perfect": {
    title: "Past perfect",
    forms: ["S + had + V3", "S + had not + V3", "Had + S + V3?"],
    uses: [
      {
        meaning: "An event before another past event",
        example: "The film had started before we found our seats.",
      },
      {
        meaning: "A reason for a past result",
        example: "She could not get in because she had forgotten her key.",
      },
      {
        meaning: "Experience up to a past point",
        example: "He had never flown before that trip.",
      },
    ],
    timeWords: "already · never · before · by the time · until then",
    compare: [
      [
        "When we arrived, the bus had left.",
        "The departure happened first.",
        "When we arrived, the bus left. → The departure happened as we arrived.",
      ],
    ],
    remember:
      "Use past perfect to make the earlier event clear. You do not need it for every action in a story when the order is already clear.",
  },
  "past-perfect-continuous": {
    title: "Past perfect continuous",
    forms: [
      "S + had been + V-ing",
      "S + had not been + V-ing",
      "Had + S + been + V-ing?",
    ],
    uses: [
      {
        meaning: "Duration before a past moment",
        example: "We had been waiting for twenty minutes when the bus came.",
      },
      {
        meaning: "An earlier activity explaining a past result",
        example: "He was tired because he had been carrying boxes.",
      },
    ],
    timeWords: "for an hour · since dawn · all day · before · when",
    compare: [
      [
        "She had painted the room.",
        "The room was complete.",
        "She had been painting the room. → Focus on the work, not whether it was complete.",
      ],
    ],
    remember:
      "Had been + -ing describes the activity before a past point. Was/were + -ing describes an activity in progress at that point.",
  },
  "will-going": {
    title: "Future simple: will",
    forms: ["S + will + V", "S + will not (won’t) + V", "Will + S + V?"],
    uses: [
      {
        meaning: "A decision made now",
        example: "The phone is ringing. I will answer it.",
      },
      {
        meaning: "An offer or promise",
        example: "I will help you with those bags.",
      },
      {
        meaning: "A prediction or belief",
        example: "I think you will enjoy the trip.",
      },
    ],
    timeWords: "tomorrow · next week · soon · one day",
    compare: [
      [
        "I will study tonight.",
        "Can express a decision now or a promise.",
        "I am going to study tonight. → An existing intention.",
      ],
      [
        "Look at those clouds. It is going to rain.",
        "A prediction based on what we can see.",
        "I think it will rain tomorrow. → A prediction or belief.",
      ],
    ],
    remember:
      "After will, use the base verb for every subject. Will and going to can overlap; context matters more than a single time word.",
  },
  "future-continuous": {
    title: "Future continuous",
    forms: [
      "S + will be + V-ing",
      "S + will not be + V-ing",
      "Will + S + be + V-ing?",
    ],
    uses: [
      {
        meaning: "In progress at a future moment",
        example: "At ten tomorrow, I will be taking an exam.",
      },
      {
        meaning: "An expected activity around a future time",
        example: "We will be travelling all afternoon, so call us later.",
      },
      {
        meaning: "Ask about an expected plan",
        example: "Will you be using the car this evening?",
      },
    ],
    timeWords: "this time tomorrow · at ten tomorrow · all afternoon",
    compare: [
      [
        "I will write the report tomorrow.",
        "A future action.",
        "At ten, I will be writing the report. → Inside the activity at that time.",
      ],
    ],
    remember:
      "Keep both parts after will: be + -ing. Not: will writing or will be write.",
  },
  "future-perfect": {
    title: "Future perfect",
    forms: [
      "S + will have + V3",
      "S + will not have + V3",
      "Will + S + have + V3?",
    ],
    uses: [
      {
        meaning: "Complete by a future deadline",
        example: "By Friday, I will have finished the report.",
      },
      {
        meaning: "Complete before another future event",
        example: "By the time you arrive, we will have cooked dinner.",
      },
      {
        meaning: "A length of time reached in the future",
        example: "By June, they will have been married for ten years.",
      },
    ],
    timeWords: "by Friday · by then · by the time · before",
    compare: [
      [
        "At six, I will be cooking.",
        "The activity is in progress at six.",
        "By six, I will have cooked dinner. → The meal is ready no later than six.",
      ],
    ],
    remember:
      "By gives a deadline, not an exact finishing time. In the time clause, say by the time you arrive, not by the time you will arrive.",
  },
  "future-perfect-continuous": {
    title: "Future perfect continuous",
    forms: [
      "S + will have been + V-ing",
      "S + will not have been + V-ing",
      "Will + S + have been + V-ing?",
    ],
    uses: [
      {
        meaning: "Duration up to a future moment",
        example: "By May, I will have been learning English for two years.",
      },
      {
        meaning: "An activity explaining a future result",
        example:
          "She will need a rest: by six, she will have been driving for eight hours.",
      },
    ],
    timeWords: "for two years by May · by then · by the time",
    compare: [
      [
        "By five, I will have written six pages.",
        "A completed amount.",
        "By five, I will have been writing for three hours. → The duration of the activity.",
      ],
    ],
    remember:
      "Use this form when the duration matters. With a state such as know, use future perfect simple: By May, I will have known her for two years.",
  },
};
