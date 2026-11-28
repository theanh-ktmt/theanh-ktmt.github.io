export type VisualScene = {
  label: string;
  sentence: string;
  focus: string;
  explain: string;
  tokens?: { role: string; text: string }[];
  marks?: { x: number; label: string; caption: string }[];
  band?: [number, number];
  reference?: { x: number; label: string };
  objects?: "one-apple" | "apples" | "water" | "clock";
  compare?: [number, number];
  dialogue?: { speaker: string; text: string }[];
};
type Lab = {
  title: string;
  invitation: string;
  kind: "timeline" | "tokens" | "objects" | "compare" | "dialogue";
  scenes: VisualScene[];
  headers: string[];
  rows: string[][];
};
export const englishVisuals: Record<string, Lab> = {
  "10": {
    title: "If…then what?",
    invitation: "Choose a situation. Check when each part happens.",
    kind: "tokens",
    scenes: [
      {
        label: "Possible future",
        sentence: "If it rains tomorrow, we will stay inside.",
        focus: "A possible future",
        explain: "After if, use present simple even for a future event.",
        tokens: [
          {
            role: "Future condition",
            text: "If it rains tomorrow",
          },
          {
            role: "Future result",
            text: "we will stay inside",
          },
        ],
      },
      {
        label: "Imagine now",
        sentence: "If I had more time, I would learn the piano.",
        focus: "Imagine a different present",
        explain:
          "Had imagines more time now. It does not describe the past here.",
        tokens: [
          {
            role: "Imagine now",
            text: "If I had more time",
          },
          {
            role: "Imagined result",
            text: "I would learn the piano",
          },
        ],
      },
      {
        label: "Change the past",
        sentence: "If I had left earlier, I would have caught the bus.",
        focus: "Imagine a different past",
        explain:
          "I left too late and missed the bus. This imagines a different result.",
        tokens: [
          {
            role: "Unreal past condition",
            text: "If I had left earlier",
          },
          {
            role: "Unreal past result",
            text: "I would have caught the bus",
          },
        ],
      },
      {
        label: "Past → now",
        sentence: "If I had slept earlier, I wouldn’t be so tired now.",
        focus: "Past cause, result now",
        explain: "I slept late in the past. I feel tired now.",
        tokens: [
          {
            role: "Unreal past condition",
            text: "If I had slept earlier",
          },
          {
            role: "Imagined result now",
            text: "I wouldn’t be so tired now",
          },
        ],
      },
    ],
    headers: ["Condition", "Result", "Use"],
    rows: [
      ["if + present", "present", "A general fact"],
      ["if + present", "will + base form", "Possible future"],
      ["if + past", "would + base form", "Imagine now or later"],
      [
        "if + had + past participle",
        "would have + past participle",
        "Unreal past",
      ],
      [
        "if + had + past participle",
        "would + base form now",
        "Past condition → present result",
      ],
    ],
  },
  "11": {
    title: "Try it in a conversation",
    invitation: "Choose a situation. Read the short exchange.",
    kind: "dialogue",
    scenes: [
      {
        label: "Ask for help",
        sentence: "Could you explain that again, please?",
        focus: "Ask for help",
        explain: "Could you…? asks someone to help. Could I…? asks permission.",
        dialogue: [
          {
            speaker: "You",
            text: "Could you explain that again, please?",
          },
          {
            speaker: "Your classmate",
            text: "Of course. Let’s look at the example together.",
          },
        ],
      },
      {
        label: "Clarify",
        sentence: "What does reliable mean?",
        focus: "Ask what a word means",
        explain: "Use What does…mean? when you do not know a word.",
        dialogue: [
          {
            speaker: "You",
            text: "What does reliable mean?",
          },
          {
            speaker: "Your classmate",
            text: "Something or someone you can depend on.",
          },
        ],
      },
      {
        label: "Disagree politely",
        sentence: "I see your point, but we need more evidence.",
        focus: "Disagree politely",
        explain: "Show that you heard the other view, then give your reason.",
        dialogue: [
          {
            speaker: "Your classmate",
            text: "I think we should use the first answer.",
          },
          {
            speaker: "You",
            text: "I see your point, but we need more evidence.",
          },
        ],
      },
      {
        label: "Invite",
        sentence: "Would you like to join our study group?",
        focus: "Invite someone",
        explain: "Would you like to…? gives someone a choice.",
        dialogue: [
          {
            speaker: "You",
            text: "Would you like to join our study group?",
          },
          {
            speaker: "Your classmate",
            text: "Yes, thanks. When do you meet?",
          },
        ],
      },
    ],
    headers: ["To…", "Say…", "What follows"],
    rows: [
      ["Ask someone to act", "Could you…?", "base verb"],
      ["Ask permission", "Could I…?", "base verb"],
      ["Suggest an activity", "How about…?", "-ing form"],
      ["Check a meaning", "What does… mean?", "the word"],
    ],
  },
  "12": {
    title: "One family, different jobs",
    invitation: "Choose a word family. Compare the word forms.",
    kind: "tokens",
    scenes: [
      {
        label: "Educate",
        sentence: "This website provides educational resources.",
        focus: "An adjective before a noun",
        explain: "Educational describes resources. Education is a noun.",
        tokens: [
          {
            role: "Verb",
            text: "educate",
          },
          {
            role: "Noun",
            text: "education",
          },
          {
            role: "Adjective",
            text: "educational",
          },
        ],
      },
      {
        label: "Succeed",
        sentence: "She completed the task successfully.",
        focus: "An adverb after an action",
        explain: "Successfully tells us how she completed the task.",
        tokens: [
          {
            role: "Verb",
            text: "succeed",
          },
          {
            role: "Noun",
            text: "success",
          },
          {
            role: "Adjective",
            text: "successful",
          },
          {
            role: "Adverb",
            text: "successfully",
          },
        ],
      },
      {
        label: "Rely",
        sentence: "Use a reliable source of information.",
        focus: "Learn a useful pair",
        explain:
          "Reliable is an adjective. Learn it with a noun: a reliable source.",
        tokens: [
          {
            role: "Verb",
            text: "rely",
          },
          {
            role: "Noun",
            text: "reliability",
          },
          {
            role: "Adjective",
            text: "reliable",
          },
          {
            role: "Adverb",
            text: "reliably",
          },
        ],
      },
    ],
    headers: ["Job", "Where it goes", "Example"],
    rows: [
      ["Noun", "after a determiner / in a noun phrase", "a success"],
      ["Verb", "the main action or state", "They succeeded."],
      [
        "Adjective",
        "before a noun / after a linking verb",
        "a successful project",
      ],
      ["Adverb", "modifying an action or description", "finished successfully"],
    ],
  },
  "01": {
    title: "Build a sentence",
    invitation: "Choose a pattern. See what each part does.",
    kind: "tokens",
    scenes: [
      {
        label: "An action",
        sentence: "Linh sleeps.",
        focus: "Subject + verb",
        explain:
          "Linh is the subject. Sleeps is the verb. This sentence needs no object.",
        tokens: [
          {
            role: "Subject",
            text: "Linh",
          },
          {
            role: "Verb",
            text: "sleeps",
          },
        ],
      },
      {
        label: "An action + object",
        sentence: "Linh reads a book.",
        focus: "Add an object",
        explain: "Ask: What does Linh read? A book is the object.",
        tokens: [
          {
            role: "Subject",
            text: "Linh",
          },
          {
            role: "Verb",
            text: "reads",
          },
          {
            role: "Object",
            text: "a book",
          },
        ],
      },
      {
        label: "A description",
        sentence: "Linh is curious.",
        focus: "Add a description",
        explain:
          "Curious describes Linh. Is joins the subject to the description.",
        tokens: [
          {
            role: "Subject",
            text: "Linh",
          },
          {
            role: "Linking verb",
            text: "is",
          },
          {
            role: "Description",
            text: "curious",
          },
        ],
      },
      {
        label: "Giving something",
        sentence: "Linh gives Minh a notebook.",
        focus: "Give someone something",
        explain:
          "Minh receives the notebook. The sentence tells us who gets what.",
        tokens: [
          {
            role: "Subject",
            text: "Linh",
          },
          {
            role: "Verb",
            text: "gives",
          },
          {
            role: "Receiver",
            text: "Minh",
          },
          {
            role: "Thing",
            text: "a notebook",
          },
        ],
      },
    ],
    headers: ["Pattern", "Meaning", "Example"],
    rows: [
      ["S + V", "An action or event", "Linh sleeps."],
      ["S + V + O", "The thing receiving the action", "Linh reads a book."],
      ["S + be + adjective", "A description", "Linh is curious."],
    ],
  },
  "02": {
    title: "Can you count it?",
    invitation: "Choose an example. Compare one, many and an amount.",
    kind: "objects",
    scenes: [
      {
        label: "One apple",
        sentence: "I have an apple.",
        focus: "One thing",
        explain: "Use a/an before one countable thing: an apple.",
        objects: "one-apple",
      },
      {
        label: "Several apples",
        sentence: "I have three apples.",
        focus: "More than one",
        explain: "Add -s for these regular plurals: one apple → three apples.",
        objects: "apples",
      },
      {
        label: "Some water",
        sentence: "I have some water.",
        focus: "An amount",
        explain:
          "Water is uncountable. Count containers instead: two glasses of water.",
        objects: "water",
      },
      {
        label: "An hour",
        sentence: "We waited for an hour.",
        focus: "Listen to the first sound",
        explain:
          "The h in hour is silent: an hour. University starts with /j/: a university.",
        objects: "clock",
      },
    ],
    headers: ["Noun type", "A useful choice", "Avoid"],
    rows: [
      [
        "Singular countable",
        "a book / an apple",
        "book (without a/an/the/my…)",
      ],
      ["Plural countable", "some books / many books", "much books"],
      [
        "Uncountable",
        "some water / a little water",
        "an advice / many information",
      ],
    ],
  },
  "03": {
    title: "One activity, four meanings",
    invitation: "Choose a form. Notice how the meaning changes.",
    kind: "timeline",
    scenes: [
      {
        label: "A routine",
        sentence: "I read before bed.",
        focus: "A habit",
        explain: "I read regularly. I may not be reading right now.",
        marks: [
          {
            x: 90,
            label: "A",
            caption: "Repeated reading",
          },
          {
            x: 180,
            label: "A",
            caption: "Repeated reading",
          },
          {
            x: 265,
            label: "A",
            caption: "Repeated reading",
          },
          {
            x: 395,
            label: "A",
            caption: "Usual pattern",
          },
          {
            x: 485,
            label: "A",
            caption: "Usual pattern",
          },
        ],
      },
      {
        label: "In progress",
        sentence: "I am reading now.",
        focus: "Happening now",
        explain: "The reading is in progress now.",
        band: [240, 395],
        marks: [
          {
            x: 320,
            label: "A",
            caption: "Reading in progress",
          },
        ],
      },
      {
        label: "A result so far",
        sentence: "I have read three chapters so far.",
        focus: "A result now",
        explain: "Three chapters are complete. We count the result so far.",
        marks: [
          {
            x: 90,
            label: "A",
            caption: "Completed chapters",
          },
          {
            x: 175,
            label: "A",
            caption: "Completed chapters",
          },
          {
            x: 255,
            label: "A",
            caption: "Completed chapters",
          },
        ],
        reference: {
          x: 320,
          label: "Count the result now",
        },
      },
      {
        label: "A duration",
        sentence: "I have been reading for an hour.",
        focus: "How long?",
        explain:
          "The reading began an hour ago. It may still be happening or have just stopped.",
        band: [105, 320],
        marks: [
          {
            x: 105,
            label: "A",
            caption: "Activity began earlier",
          },
        ],
        reference: {
          x: 320,
          label: "Look back from now",
        },
      },
    ],
    headers: ["Form", "Meaning", "Ask yourself"],
    rows: [
      ["I read", "Habit", "What do I usually do?"],
      ["I am reading", "Activity in progress", "What is happening now?"],
      ["I have read", "Result up to now", "What have I completed?"],
      [
        "I have been reading",
        "Activity / duration",
        "How long has it been going on?",
      ],
    ],
  },
  "04": {
    title: "What happened first?",
    invitation: "Choose an example. Follow the events on the timeline.",
    kind: "timeline",
    scenes: [
      {
        label: "An event",
        sentence: "I visited the museum last Saturday.",
        focus: "A finished event",
        explain: "The visit happened last Saturday. That time is finished.",
        marks: [
          {
            x: 160,
            label: "A",
            caption: "The museum visit",
          },
        ],
      },
      {
        label: "A background activity",
        sentence: "I was cooking when the lights went out.",
        focus: "An action in progress",
        explain: "I was already cooking when the lights went out.",
        band: [65, 260],
        marks: [
          {
            x: 205,
            label: "B",
            caption: "The lights went out",
          },
        ],
      },
      {
        label: "Earlier than then",
        sentence: "The bus had left before we reached the stop.",
        focus: "Before another past event",
        explain: "First the bus left. Then we reached the stop.",
        marks: [
          {
            x: 90,
            label: "A",
            caption: "The bus left",
          },
          {
            x: 245,
            label: "B",
            caption: "We reached the stop",
          },
        ],
        reference: {
          x: 245,
          label: "Past reference point",
        },
      },
      {
        label: "A process before then",
        sentence:
          "I had been running for twenty minutes when it started to rain.",
        focus: "How long before then?",
        explain: "The running lasted twenty minutes before the rain started.",
        band: [55, 235],
        marks: [
          {
            x: 235,
            label: "B",
            caption: "It started to rain",
          },
        ],
        reference: {
          x: 235,
          label: "Past reference point",
        },
      },
    ],
    headers: ["Form", "Viewpoint", "Example focus"],
    rows: [
      ["Past simple", "A finished past event", "I visited."],
      ["Past continuous", "Inside a past activity", "I was cooking."],
      ["Past perfect", "Before a past reference point", "The bus had left."],
      [
        "Past perfect continuous",
        "A process leading up to that point",
        "I had been running.",
      ],
    ],
  },
  "05": {
    title: "Talking about the future",
    invitation: "Choose a decision, plan or future time.",
    kind: "timeline",
    scenes: [
      {
        label: "A decision now",
        sentence: "That bag looks heavy. I will carry it.",
        focus: "Decide now",
        explain:
          "The speaker decides to help now. Will also works for promises and predictions.",
        marks: [
          {
            x: 500,
            label: "A",
            caption: "Carry the bag after the decision",
          },
        ],
        reference: {
          x: 320,
          label: "The decision is made now",
        },
      },
      {
        label: "An existing plan",
        sentence: "I am going to study tonight.",
        focus: "Plan ahead",
        explain: "The speaker already plans to study tonight.",
        marks: [
          {
            x: 485,
            label: "A",
            caption: "The planned study session",
          },
        ],
      },
      {
        label: "In progress later",
        sentence: "At ten tomorrow, I will be taking an exam.",
        focus: "In progress later",
        explain: "At ten tomorrow, the exam will be in progress.",
        band: [405, 565],
        reference: {
          x: 490,
          label: "Ten tomorrow",
        },
      },
      {
        label: "Complete by then",
        sentence: "By Friday, I will have finished the report.",
        focus: "Finished by then",
        explain: "The report will be complete by Friday, possibly earlier.",
        marks: [
          {
            x: 420,
            label: "A",
            caption: "The report is finished",
          },
        ],
        reference: {
          x: 540,
          label: "Friday: the deadline",
        },
      },
      {
        label: "Duration by then",
        sentence: "By June, I will have been learning French for a year.",
        focus: "How long by then?",
        explain: "By June, the learning will have lasted a year.",
        band: [130, 530],
        reference: {
          x: 530,
          label: "By June",
        },
      },
    ],
    headers: ["Meaning", "Form", "Example"],
    rows: [
      ["Decision / promise", "will + base form", "I will help."],
      ["An existing plan", "be going to + base form", "I am going to study."],
      [
        "An arrangement",
        "present continuous",
        "I am meeting my tutor tomorrow.",
      ],
      ["Fixed timetable", "present simple", "The train leaves at six."],
    ],
  },
  "06": {
    title: "Must, should or might?",
    invitation: "Choose a message. What does it mean?",
    kind: "tokens",
    scenes: [
      {
        label: "Required",
        sentence: "You must sign in.",
        focus: "Necessary",
        explain: "You need to sign in.",
        tokens: [
          {
            role: "Person",
            text: "You",
          },
          {
            role: "Requirement",
            text: "must",
          },
          {
            role: "Action",
            text: "sign in",
          },
        ],
      },
      {
        label: "Not allowed",
        sentence: "You mustn’t enter this room.",
        focus: "Not allowed",
        explain: "You cannot enter. Mustn’t is a rule against doing something.",
        tokens: [
          {
            role: "Person",
            text: "You",
          },
          {
            role: "Prohibition",
            text: "mustn’t",
          },
          {
            role: "Action",
            text: "enter this room",
          },
        ],
      },
      {
        label: "Optional",
        sentence: "You don’t have to print the form.",
        focus: "Your choice",
        explain: "You can print the form, but it is not necessary.",
        tokens: [
          {
            role: "Person",
            text: "You",
          },
          {
            role: "No requirement",
            text: "don’t have to",
          },
          {
            role: "Action",
            text: "print the form",
          },
        ],
      },
      {
        label: "Advice",
        sentence: "You should check the address.",
        focus: "A good idea",
        explain: "Should gives advice, not an order.",
        tokens: [
          {
            role: "Person",
            text: "You",
          },
          {
            role: "Advice",
            text: "should",
          },
          {
            role: "Action",
            text: "check the address",
          },
        ],
      },
      {
        label: "Possible",
        sentence: "She might be at the library.",
        focus: "Maybe",
        explain: "She may be at the library, but we are not sure.",
        tokens: [
          {
            role: "Person",
            text: "She",
          },
          {
            role: "Possibility",
            text: "might",
          },
          {
            role: "Situation",
            text: "be at the library",
          },
        ],
      },
    ],
    headers: ["Expression", "Message", "Can I choose?"],
    rows: [
      ["must", "Required", "No — it is necessary."],
      ["mustn’t", "Not allowed", "No — do not do it."],
      ["don’t have to", "Not necessary", "Yes — it is optional."],
    ],
  },
  "07": {
    title: "Compare two things",
    invitation: "Choose a comparison. Look at the widths.",
    kind: "compare",
    scenes: [
      {
        label: "Equal",
        sentence: "Box A is as wide as Box B.",
        focus: "The same width",
        explain: "As wide as means the widths are equal.",
        compare: [150, 150],
      },
      {
        label: "More",
        sentence: "Box A is wider than Box B.",
        focus: "A is wider",
        explain: "Use wider than, not more wider than.",
        compare: [215, 110],
      },
      {
        label: "Less",
        sentence: "Box A is not as wide as Box B.",
        focus: "A is narrower",
        explain: "Not as wide as means A has less width than B.",
        compare: [110, 215],
      },
    ],
    headers: ["Adjective", "Comparative", "Superlative"],
    rows: [
      ["short", "shorter", "the shortest"],
      ["useful", "more useful", "the most useful"],
      ["good", "better", "the best"],
      ["bad", "worse", "the worst"],
    ],
  },
  "08": {
    title: "What follows the verb?",
    invitation: "Choose a verb. Notice the form after it.",
    kind: "tokens",
    scenes: [
      {
        label: "Want",
        sentence: "I want to learn.",
        focus: "want + to + verb",
        explain: "After want, use to learn.",
        tokens: [
          {
            role: "Subject",
            text: "I",
          },
          {
            role: "Verb",
            text: "want",
          },
          {
            role: "To-infinitive",
            text: "to learn",
          },
        ],
      },
      {
        label: "Enjoy",
        sentence: "I enjoy learning.",
        focus: "enjoy + -ing",
        explain: "After enjoy, use learning.",
        tokens: [
          {
            role: "Subject",
            text: "I",
          },
          {
            role: "Verb",
            text: "enjoy",
          },
          {
            role: "-ing form",
            text: "learning",
          },
        ],
      },
      {
        label: "Stop doing",
        sentence: "He stopped smoking.",
        focus: "End an activity",
        explain: "He gives up smoking or ends that activity.",
        tokens: [
          {
            role: "Subject",
            text: "He",
          },
          {
            role: "Verb",
            text: "stopped",
          },
          {
            role: "Activity ended",
            text: "smoking",
          },
        ],
      },
      {
        label: "Stop to do",
        sentence: "He stopped to smoke.",
        focus: "Pause to do something else",
        explain: "He pauses another activity so that he can smoke.",
        tokens: [
          {
            role: "Subject",
            text: "He",
          },
          {
            role: "Verb",
            text: "stopped",
          },
          {
            role: "Purpose",
            text: "to smoke",
          },
        ],
      },
    ],
    headers: ["After…", "What follows", "Example"],
    rows: [
      ["want / decide", "to + base form", "decide to leave"],
      ["enjoy / avoid", "-ing", "avoid checking"],
      ["a preposition", "noun / -ing", "interested in learning"],
      ["let + object", "base form", "let me choose"],
    ],
  },
  "09": {
    title: "Same event, new focus",
    invitation: "Choose active or passive. What comes first?",
    kind: "tokens",
    scenes: [
      {
        label: "Active",
        sentence: "The teacher checked the reports.",
        focus: "The person doing the action",
        explain:
          "The teacher does the checking. The reports receive the action.",
        tokens: [
          {
            role: "Doer",
            text: "The teacher",
          },
          {
            role: "Action",
            text: "checked",
          },
          {
            role: "Receiver",
            text: "the reports",
          },
        ],
      },
      {
        label: "Passive",
        sentence: "The reports were checked by the teacher.",
        focus: "The thing receiving the action",
        explain:
          "Start with the reports. Use were checked for the past passive.",
        tokens: [
          {
            role: "Receiver",
            text: "The reports",
          },
          {
            role: "Past passive",
            text: "were checked",
          },
          {
            role: "Who did it",
            text: "by the teacher",
          },
        ],
      },
      {
        label: "Without by…",
        sentence: "The reports were checked.",
        focus: "No need to say who",
        explain: "Leave out by… when the doer is unknown or not important.",
        tokens: [
          {
            role: "Receiver",
            text: "The reports",
          },
          {
            role: "Past passive",
            text: "were checked",
          },
        ],
      },
    ],
    headers: ["Type", "Passive form", "Example"],
    rows: [
      ["Simple", "be + past participle", "is checked / was checked"],
      ["Continuous", "be + being + past participle", "is being checked"],
      ["Perfect", "have + been + past participle", "has been checked"],
      ["Modal", "modal + be + past participle", "must be checked"],
    ],
  },
};
