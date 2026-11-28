type Reference = {
  title: string;
  intro?: string;
  headers: string[];
  rows: string[][];
  note?: string;
};
export const lessonReferences: Record<string, Reference[]> = {
  "01": [
    {
      title: "Seven useful sentence patterns",
      intro: "C describes the subject or object. A adds where, when or how.",
      headers: ["Pattern", "Example", "Notice"],
      rows: [
        ["S + V", "The baby sleeps.", "Some verbs need no object."],
        ["S + V + O", "Lan reads a book.", "A book receives the action."],
        ["S + V + C", "The soup smells good.", "Good describes the soup."],
        ["S + V + A", "We live in Hanoi.", "In Hanoi tells us where."],
        ["S + V + O + O", "She gave me a pen.", "A person receives a thing."],
        ["S + V + O + C", "The news made him happy.", "Happy describes him."],
        [
          "S + V + O + A",
          "Put your bag on the chair.",
          "The place completes the instruction.",
        ],
      ],
    },
    {
      title: "Turn a statement into a question",
      headers: ["Statement", "Question", "Short answer"],
      rows: [
        ["She is ready.", "Is she ready?", "Yes, she is. / No, she isn’t."],
        [
          "They can swim.",
          "Can they swim?",
          "Yes, they can. / No, they can’t.",
        ],
        [
          "He likes tea.",
          "Does he like tea?",
          "Yes, he does. / No, he doesn’t.",
        ],
        [
          "They left early.",
          "Did they leave early?",
          "Yes, they did. / No, they didn’t.",
        ],
        [
          "She has finished.",
          "Has she finished?",
          "Yes, she has. / No, she hasn’t.",
        ],
      ],
      note: "After do, does and did, use the base verb. In a short answer, repeat the helper verb, not the whole sentence.",
    },
  ],
  "02": [
    {
      title: "Choose a quantity word",
      headers: ["Use with", "Pattern", "Example"],
      rows: [
        [
          "Plural countable nouns",
          "many / (a) few / several",
          "There are several shops nearby.",
        ],
        [
          "Uncountable nouns",
          "much / (a) little",
          "We have a little time left.",
        ],
        ["Both", "some / any / a lot of / enough", "Do you have enough money?"],
        [
          "Offers and requests",
          "some in a question",
          "Would you like some tea?",
        ],
        [
          "Not enough",
          "few / little",
          "Few people came. → Fewer than we hoped.",
        ],
        [
          "Some available",
          "a few / a little",
          "A few people helped. → We had some help.",
        ],
        ["Two things", "both / either / neither", "Both answers are correct."],
        ["One at a time", "each + singular noun", "Each student has a ticket."],
      ],
    },
    {
      title: "Nouns that need extra care",
      headers: ["Word", "Use it naturally", "Avoid"],
      rows: [
        ["advice", "some advice / a piece of advice", "an advice"],
        [
          "information",
          "some information / two pieces of information",
          "informations",
        ],
        [
          "furniture",
          "some furniture / three items of furniture",
          "three furnitures",
        ],
        ["news", "The news is good.", "The news are good."],
        ["people", "Many people are waiting.", "Many people is waiting."],
        ["money", "How much money do you need?", "How many money…?"],
        [
          "a/the",
          "I saw a dog. The dog was wet.",
          "Using the before the listener knows which one.",
        ],
      ],
      note: "Some nouns change meaning: two coffees = two cups of coffee; a paper = a newspaper or document; paper = the material.",
    },
  ],
  "06": [
    {
      title: "What do modals mean?",
      headers: ["Meaning", "Pattern", "Example"],
      rows: [
        ["Ability now", "can + V", "She can speak Japanese."],
        ["General past ability", "could + V", "I could swim when I was six."],
        ["Permission", "can / may + V", "May I sit here?"],
        ["Advice", "should / ought to + V", "You should get some rest."],
        [
          "A strong warning",
          "had better + V",
          "You had better save the file now.",
        ],
        ["Necessary", "must / have to + V", "You have to show your ticket."],
        [
          "Not necessary",
          "don’t have to / needn’t + V",
          "You needn’t bring any food.",
        ],
        ["Not allowed", "mustn’t + V", "You mustn’t park here."],
        ["Possible", "may / might / could + V", "They might arrive late."],
        [
          "A strong guess",
          "must / can’t + V",
          "She must be tired after that walk.",
        ],
      ],
      note: "Most modals take a base verb without to. Have to and ought to include to. Could often describes general past ability; use was/were able to for a successful action on one occasion.",
    },
    {
      title: "Look back with modal + have + V3",
      headers: ["Pattern", "Meaning", "Example"],
      rows: [
        [
          "must have + V3",
          "I feel sure it happened.",
          "He must have forgotten our meeting.",
        ],
        [
          "might/may/could have + V3",
          "Perhaps it happened.",
          "She might have missed the train.",
        ],
        [
          "can’t/couldn’t have + V3",
          "I feel sure it did not happen.",
          "He can’t have finished already.",
        ],
        [
          "should have + V3",
          "A good action was not done.",
          "I should have checked the address.",
        ],
        [
          "shouldn’t have + V3",
          "An action was a mistake.",
          "We shouldn’t have left so late.",
        ],
        [
          "needn’t have + V3",
          "It was done, but was unnecessary.",
          "You needn’t have bought bread; we had some.",
        ],
      ],
      note: "Didn’t need to says there was no need; it does not always tell us whether the action happened.",
    },
  ],
  "07": [
    {
      title: "Compare clearly",
      headers: ["Pattern", "Example", "Meaning"],
      rows: [
        [
          "-er / more…than",
          "This bag is lighter than mine.",
          "Compare two things.",
        ],
        [
          "the -est / the most…",
          "This is the most useful chapter.",
          "Compare with a whole group.",
        ],
        ["as…as", "This room is as bright as that one.", "Equal."],
        [
          "not as…as",
          "This road is not as wide as the main road.",
          "Less of a quality.",
        ],
        [
          "much / far / a little + comparative",
          "The new route is much shorter.",
          "Say how large the difference is.",
        ],
        [
          "the + comparative…, the + comparative…",
          "The more you practise, the easier it gets.",
          "Two changes are connected.",
        ],
        [
          "comparative + and + comparative",
          "The days are getting longer and longer.",
          "A continuing change.",
        ],
        [
          "one of the + superlative + plural noun",
          "It is one of the busiest streets.",
          "One member of a top group.",
        ],
      ],
    },
    {
      title: "Too, enough, so and such",
      headers: ["Pattern", "Example"],
      rows: [
        ["too + adjective + to + V", "The bag is too heavy to lift."],
        ["adjective + enough + to + V", "The bag is light enough to carry."],
        ["enough + noun", "We have enough chairs."],
        [
          "so + adjective/adverb + that",
          "She spoke so quietly that I could not hear.",
        ],
        [
          "such + (a/an) + adjective + noun + that",
          "It was such a useful book that I read it twice.",
        ],
        [
          "too much + uncountable / too many + plural",
          "There is too much noise and too many people.",
        ],
      ],
    },
  ],
  "08": [
    {
      title: "Learn the verb and its pattern",
      headers: ["Pattern", "Common verbs", "Example"],
      rows: [
        [
          "verb + to + V",
          "want, hope, decide, plan, promise, refuse",
          "She promised to call.",
        ],
        [
          "verb + V-ing",
          "enjoy, avoid, finish, mind, suggest, keep",
          "He suggested taking the bus.",
        ],
        [
          "verb + someone + to + V",
          "ask, tell, want, invite, encourage",
          "They invited us to join.",
        ],
        ["make/let + someone + V", "make, let", "Let me explain."],
        ["help + someone + (to) V", "help", "She helped me (to) carry it."],
        [
          "preposition + V-ing",
          "before, after, without, in",
          "Check the answer before leaving.",
        ],
        [
          "look forward to + V-ing",
          "to is a preposition here",
          "I look forward to hearing from you.",
        ],
        [
          "be used to + noun/V-ing",
          "be familiar with",
          "I am used to working early.",
        ],
      ],
    },
    {
      title: "A different form, a different meaning",
      headers: ["Compare", "Meaning", "Example"],
      rows: [
        [
          "remember to do",
          "Remember first; do it next.",
          "Remember to lock the door.",
        ],
        [
          "remember doing",
          "Have a memory of an earlier action.",
          "I remember locking the door.",
        ],
        [
          "stop to do",
          "Pause one activity to do another.",
          "We stopped to buy water.",
        ],
        ["stop doing", "End the activity.", "She stopped checking her phone."],
        [
          "try to do",
          "Make an effort.",
          "I tried to open the jar, but it was too tight.",
        ],
        [
          "try doing",
          "Test a possible solution.",
          "Try restarting the computer.",
        ],
        [
          "regret doing",
          "Feel sorry about an earlier action.",
          "I regret sending that message.",
        ],
        [
          "regret to say/inform",
          "Introduce bad news politely.",
          "We regret to inform you that the event is cancelled.",
        ],
      ],
    },
  ],
  "09": [
    {
      title: "Choose the passive form",
      headers: ["Time or pattern", "Active", "Passive"],
      rows: [
        ["Present simple", "They check the files.", "The files are checked."],
        ["Past simple", "They checked the files.", "The files were checked."],
        [
          "Present continuous",
          "They are checking the files.",
          "The files are being checked.",
        ],
        [
          "Past continuous",
          "They were checking the files.",
          "The files were being checked.",
        ],
        [
          "Present perfect",
          "They have checked the files.",
          "The files have been checked.",
        ],
        [
          "Past perfect",
          "They had checked the files.",
          "The files had been checked.",
        ],
        ["Future", "They will check the files.", "The files will be checked."],
        ["Modal", "They must check the files.", "The files must be checked."],
        [
          "Causative",
          "Someone repairs my bike for me.",
          "I have my bike repaired.",
        ],
      ],
      note: "Keep the time and meaning. Only verbs with a suitable object can normally become passive: He arrived cannot become He was arrived.",
    },
    {
      title: "Report from a later time",
      headers: ["Original words", "Common change", "Reported example"],
      rows: [
        [
          "I am tired.",
          "present simple → past simple",
          "She said she was tired.",
        ],
        [
          "I am studying.",
          "present continuous → past continuous",
          "She said she was studying.",
        ],
        [
          "I have finished.",
          "present perfect → past perfect",
          "She said she had finished.",
        ],
        [
          "I saw it.",
          "past simple → past perfect",
          "She said she had seen it.",
        ],
        ["I will help.", "will → would", "She said she would help."],
        ["I can come.", "can → could", "She said she could come."],
        [
          "Are you ready?",
          "if/whether + statement order",
          "She asked if I was ready.",
        ],
        ["Please wait.", "ask + person + to + V", "She asked me to wait."],
      ],
      note: "These changes fit reporting later. A fact that is still true can stay in the present. Change pronouns, today/tomorrow and here only when the real situation requires it.",
    },
  ],
  "10": [
    {
      title: "Choose the conditional",
      headers: ["Use", "Pattern", "Example"],
      rows: [
        [
          "General fact (zero)",
          "if + present, present",
          "If you heat ice, it melts.",
        ],
        [
          "Possible future (first)",
          "if + present, will + V",
          "If it rains, we will stay inside.",
        ],
        [
          "Imagine now/later (second)",
          "if + past, would + V",
          "If I had a car, I would drive.",
        ],
        [
          "Imagine a different past (third)",
          "if + had + V3, would have + V3",
          "If I had left earlier, I would have caught the bus.",
        ],
        [
          "Past cause → result now (mixed)",
          "if + had + V3, would + V now",
          "If I had slept well, I would not be tired now.",
        ],
        [
          "Present state → past result (mixed)",
          "if + past, would have + V3",
          "If I spoke French, I would have understood yesterday’s talk.",
        ],
      ],
      note: "Unless means if not: Unless you hurry, you will miss the bus. In the usual pattern, do not add not again after unless.",
    },
    {
      title: "Wishes and useful connectors",
      headers: ["Pattern", "Use", "Example"],
      rows: [
        [
          "wish / if only + past form",
          "A different present",
          "I wish I had more time.",
        ],
        [
          "wish / if only + had + V3",
          "A past regret",
          "If only I had saved the file.",
        ],
        [
          "wish + would + V",
          "A change you want",
          "I wish the neighbours would be quieter.",
        ],
        [
          "although + clause",
          "Contrast",
          "Although it was late, we continued.",
        ],
        ["despite + noun/V-ing", "Contrast", "Despite the rain, we went out."],
        [
          "because + clause / because of + noun",
          "Reason",
          "We stayed in because of the rain.",
        ],
        [
          "so that + clause / in order to + V",
          "Purpose",
          "I spoke slowly so that everyone could follow.",
        ],
        [
          "both…and / either…or / neither…nor",
          "Join matching word forms",
          "You can either walk or take the bus.",
        ],
      ],
    },
  ],
  "11": [
    {
      title: "Useful patterns for real situations",
      headers: ["To…", "Pattern", "Example"],
      rows: [
        [
          "Ask for something",
          "Could you + V…?",
          "Could you send me the address?",
        ],
        [
          "Ask permission",
          "Would it be OK if + past…?",
          "Would it be OK if I left early?",
        ],
        ["Offer help", "Shall I + V…?", "Shall I carry that for you?"],
        [
          "Suggest",
          "Why don’t we + V…?",
          "Why don’t we start with an example?",
        ],
        ["Invite", "Would you like to + V…?", "Would you like to join us?"],
        [
          "Give a preference",
          "would rather + V + than + V",
          "I would rather walk than wait.",
        ],
        [
          "Compare preferences",
          "prefer + noun/-ing + to + noun/-ing",
          "I prefer reading to watching TV.",
        ],
        [
          "Say what is necessary",
          "need to + V",
          "I need to check the timetable.",
        ],
        [
          "Explain a difficulty",
          "have trouble + V-ing",
          "I have trouble remembering names.",
        ],
        [
          "Talk about time needed",
          "It takes + person + time + to + V",
          "It takes me ten minutes to walk home.",
        ],
        [
          "Talk about time spent",
          "spend + time + V-ing",
          "I spend ten minutes reviewing words.",
        ],
        [
          "Talk about a purpose",
          "so that + person + can/could + V",
          "I wrote it down so that I could remember.",
        ],
        ["Ask for meaning", "What does…mean?", "What does reliable mean?"],
        [
          "Check your understanding",
          "Do you mean…?",
          "Do you mean that the class is cancelled?",
        ],
        [
          "Ask for repetition",
          "Could you say…again?",
          "Could you say the last part again?",
        ],
        [
          "Disagree politely",
          "I see your point, but…",
          "I see your point, but we need more time.",
        ],
        [
          "Give an example",
          "For example,…",
          "Some verbs are irregular. For example, go becomes went.",
        ],
        [
          "Write a polite request",
          "I would appreciate it if you could…",
          "I would appreciate it if you could reply by Friday.",
        ],
        [
          "Close an email",
          "I look forward to + V-ing",
          "I look forward to hearing from you.",
        ],
        [
          "Describe a gradual change",
          "get + comparative",
          "The exercises are getting easier.",
        ],
      ],
    },
  ],
  "12": [
    {
      title: "Learn words in families",
      headers: ["Verb", "Noun", "Adjective", "Example"],
      rows: [
        [
          "educate",
          "education",
          "educational",
          "The school provides educational resources.",
        ],
        [
          "develop",
          "development",
          "developed / developing",
          "Reading helps language development.",
        ],
        ["decide", "decision", "decisive", "We need to make a decision today."],
        [
          "create",
          "creation / creativity",
          "creative",
          "She found a creative solution.",
        ],
        [
          "succeed",
          "success",
          "successful",
          "Practice helped the project succeed.",
        ],
        [
          "improve",
          "improvement",
          "improved",
          "I can see an improvement in your writing.",
        ],
        ["rely", "reliability", "reliable", "Use a reliable source."],
        [
          "differ",
          "difference",
          "different",
          "What is the difference between these forms?",
        ],
        ["choose", "choice", "chosen", "You have a choice of three topics."],
        [
          "explain",
          "explanation",
          "explanatory",
          "Could you give a shorter explanation?",
        ],
      ],
      note: "Related words are not always interchangeable. Read the whole sentence before choosing a noun, verb, adjective or adverb.",
    },
  ],
};
