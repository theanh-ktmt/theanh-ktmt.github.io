const s = (title, rule, pattern, examples, remember = "") => ({
  title,
  rule,
  pattern,
  examples,
  remember,
});
export const teaching = {
  "a-and-an": [
    s(
      "One thing",
      "Use a or an before one countable thing.",
      ["a + consonant sound", "an + vowel sound"],
      ["a book · a cat · a pen", "an apple · an egg · an umbrella"],
      "A vowel letter is not always a vowel sound. Listen to the start of the word.",
    ),
    s(
      "Listen, then choose",
      "The first sound matters more than the first letter.",
      ["a university → /j/", "an hour → silent h"],
      ["She is a student.", "He is an engineer.", "We waited for an hour."],
      "Do not add a/an to plural nouns: books, not a books.",
    ),
    s(
      "A new thing, then the same thing",
      "Use a/an to introduce something. Use the when the listener knows which one.",
      ["a/an → new", "the → already known"],
      [
        "I have a dog. The dog is small.",
        "She bought an orange. The orange is sweet.",
      ],
    ),
  ],
  "am-is-are": [
    s(
      "Say who or what",
      "Be links a person or thing to a name, description or place.",
      ["I am", "you/we/they are", "he/she/it is"],
      ["I am Mai.", "You are kind.", "It is a blue bag.", "We are at school."],
    ),
    s(
      "Make it negative",
      "Put not after am, is or are.",
      ["am/is/are + not"],
      [
        "I am not tired.",
        "It is not a cat. → It isn’t a cat.",
        "You are not late. → You aren’t late.",
      ],
      "I’m, you’re and it’s are short forms. It’s means it is here.",
    ),
    s(
      "Ask and answer",
      "Put be before the person or thing.",
      ["Are you…?", "Is it…?"],
      ["Are you ready? — Yes, I am.", "Is it red? — No, it isn’t."],
      "Do not add do: Is it big?, not Does it is big?",
    ),
  ],
  "what-is-it": [
    s(
      "Ask about one object",
      "Use What is it? when you do not know the name of a thing.",
      ["What is it?", "It is a/an + noun."],
      ["What is it? — It is a pencil.", "What is it? — It’s an orange."],
      "It’s is the short form of it is. Keep a/an before a singular countable noun.",
    ),
    s(
      "Point and ask",
      "Use this for something near you and that for something farther away.",
      ["What is this/that?"],
      ["What is this? — It’s a ruler.", "What is that? — It’s a bus."],
    ),
    s(
      "Check your idea",
      "Use Is it…? if you want to check a name or description.",
      ["Is it a/an…?"],
      ["Is it a tiger? — Yes, it is.", "Is it an apple? — No, it’s a ball."],
    ),
  ],
  "singular-and-plural-nouns": [
    s(
      "Add -s or -es",
      "Use a plural noun for more than one. Add -es after endings such as -s, -sh, -ch and -x.",
      ["cat → cats", "box → boxes"],
      [
        "one book → three books",
        "one watch → two watches",
        "one bus → four buses",
      ],
    ),
    s(
      "Watch the spelling",
      "A consonant before y usually changes y to ies. After a vowel, just add s.",
      ["city → cities", "toy → toys"],
      ["There are two babies in the room.", "The children have three toys."],
      "Some -f words change to -ves, such as leaf → leaves, but not all: roof → roofs.",
    ),
    s(
      "Learn irregular plurals",
      "Some words do not follow the usual rule. Learn them as pairs.",
      ["child → children", "foot → feet", "person → people"],
      [
        "The children are outside.",
        "My feet are cold.",
        "Two people are waiting.",
      ],
      "Use are with these plural subjects, not is.",
    ),
  ],
  "how-many-and-there-is": [
    s(
      "Ask for a number",
      "After How many, use a plural countable noun.",
      ["How many + plural noun + are there?"],
      ["How many cats are there?", "How many boxes are there in the room?"],
      "Use how much with an amount such as water, not how many water.",
    ),
    s(
      "Say what exists",
      "Use there is for one thing, and there are for two or more.",
      ["There is a/an…", "There are + number + plural noun."],
      [
        "There is a cat under the table.",
        "There are three cats under the table.",
      ],
    ),
    s(
      "Ask yes/no questions",
      "Move is or are before there.",
      ["Is there…?", "Are there…?"],
      [
        "Is there a shop nearby? — Yes, there is.",
        "Are there two windows? — No, there aren’t.",
      ],
      "There are no cats and There aren’t any cats both describe zero cats.",
    ),
  ],
  "in-on-under": [
    s(
      "See the position",
      "Use in for inside, on for touching a surface, and under for a lower position.",
      ["in the box", "on the box", "under the box"],
      [
        "The ball is in the box.",
        "The cup is on the table.",
        "The shoes are under the chair.",
      ],
    ),
    s(
      "Ask where",
      "Use Where is…? for one thing and Where are…? for more than one.",
      ["Where is/are + noun?"],
      [
        "Where is the pen? — It is on the desk.",
        "Where are the books? — They are in the bag.",
      ],
    ),
    s(
      "Keep the whole phrase",
      "A place phrase often needs the, a or a possessive word before the noun.",
      ["under the chair", "in my bag"],
      ["The cat is under the chair.", "My keys are in your bag."],
      "Say on the table, not on table.",
    ),
  ],
  "have-has-can": [
    s(
      "Talk about possession",
      "Use have with I/you/we/they and has with he/she/it.",
      ["I/you/we/they have", "he/she/it has"],
      ["I have a bike.", "She has a yellow bag.", "They have two dogs."],
    ),
    s(
      "Talk about ability",
      "Use can or can’t with the base verb. The form stays the same for every subject.",
      ["S + can/can’t + V"],
      ["I can swim.", "He can ride a bike.", "We can’t fly."],
      "Say She can sing, not She can sings or She can to sing.",
    ),
    s(
      "Ask about possession or ability",
      "Use do/does with have. Move can before the subject for ability.",
      ["Does she have…?", "Can she + V?"],
      [
        "Does she have a pet? — Yes, she does.",
        "Can they dance? — No, they can’t.",
      ],
      "After does, write have, not has.",
    ),
  ],
  "possessive-adjectives": [
    s(
      "Put the owner before the noun",
      "A possessive adjective tells us whose thing it is. It comes before a noun.",
      [
        "I → my",
        "you → your",
        "he → his",
        "she → her",
        "it → its",
        "we → our",
        "they → their",
      ],
      [
        "This is my book.",
        "Her brother is tall.",
        "Their classroom is upstairs.",
      ],
    ),
    s(
      "Match the owner, not the object",
      "Choose his or her by the owner, not by the thing owned.",
      ["his bag = the boy’s bag", "her bike = the girl’s bike"],
      [
        "Nam has a sister. His sister is six.",
        "Lan has a brother. Her brother is ten.",
      ],
    ),
    s(
      "Do not add an apostrophe",
      "Its shows possession. It’s is short for it is or it has.",
      ["its name", "it’s = it is / it has"],
      ["The dog is eating its food.", "It’s a friendly dog."],
      "My needs a noun: my pen. Mine stands alone: This pen is mine.",
    ),
  ],
  "this-that-these-those": [
    s(
      "Near or far? One or many?",
      "Choose by both distance and number.",
      ["near: this / these", "far: that / those"],
      [
        "This is my pencil.",
        "These are my pencils.",
        "That is your bag.",
        "Those are your bags.",
      ],
    ),
    s(
      "Match the verb and noun",
      "This and that normally take is and a singular noun. These and those take are and plural nouns.",
      ["this/that + singular", "these/those + plural"],
      ["This book is interesting.", "Those shoes are new."],
      "These is a books has three mismatches. Say These are books.",
    ),
    s(
      "Ask about the things",
      "Use what with is or are to ask their names.",
      ["What is this?", "What are those?"],
      [
        "What are these? — They are keys.",
        "Are those your shoes? — Yes, they are.",
      ],
    ),
  ],
  "in-on-at-time": [
    s(
      "Choose the size of the time period",
      "Use in for months, years and parts of the day; on for days and dates; at for clock times.",
      [
        "in July / in 2026 / in the morning",
        "on Monday / on 5 May",
        "at seven / at noon",
      ],
      ["We meet at eight on Tuesday.", "My birthday is in July."],
    ),
    s(
      "Learn useful exceptions",
      "Some common phrases have their own preposition.",
      ["at night", "at the weekend (BrE)", "on the weekend (AmE)"],
      [
        "I study in the evening, but not late at night.",
        "The shop opens on Monday morning.",
      ],
      "A named day makes on Monday morning, not in Monday morning.",
    ),
    s(
      "Know when to leave it out",
      "Do not normally use in/on/at before next, last, this or every.",
      ["next week", "last Friday", "every morning"],
      ["I will call you next week.", "She walks every morning."],
      "Say next Monday, not on next Monday.",
    ),
  ],
  "wh-questions": [
    s(
      "Choose the question word",
      "Ask for the information you need.",
      [
        "what = thing",
        "where = place",
        "when/what time = time",
        "why = reason",
        "who = person",
      ],
      [
        "Where do you live?",
        "What time does school start?",
        "Why is she upset?",
      ],
    ),
    s(
      "Build the question",
      "Use helper + subject + base verb with most action verbs. With be, put be before the subject.",
      ["Wh + do/does/did + S + V?", "Wh + am/is/are + S?"],
      ["When do they study?", "Where is your bag?", "What does she want?"],
    ),
    s(
      "Ask who did the action",
      "When who or what is the subject, do not add do/does/did in a neutral question.",
      ["Who + verb…?"],
      ["Who lives here?", "Who opened the door?", "What happened?"],
      "Compare Who called Lan? (subject) and Who did Lan call? (object).",
    ),
  ],
  "likes-and-would-like": [
    s(
      "Talk about an interest",
      "Like and love often take an -ing form when we talk about activities.",
      ["like/love + V-ing"],
      ["I like reading comics.", "She loves playing badminton."],
      "Like/love + to + verb is also possible. These examples practise the -ing pattern.",
    ),
    s(
      "Say what you want",
      "Would like is a polite way to say want. It can take a noun or to + verb.",
      ["would like + noun", "would like + to + V"],
      ["I would like some water.", "We would like to visit Hue."],
      "Would does not change for he/she: She would like, not she would likes.",
    ),
    s(
      "Offer and invite",
      "Use Would you like…? The reply can be short and polite.",
      ["Would you like + noun/to + V?"],
      [
        "Would you like some tea? — Yes, please.",
        "Would you like to join us? — I’d love to.",
      ],
    ),
  ],
  "frequency-adverbs": [
    s(
      "Choose how often",
      "The words move from every time to no time. They do not have fixed percentages.",
      ["always → usually → often → sometimes → rarely → never"],
      [
        "I usually walk to school.",
        "She sometimes takes the bus.",
        "He never drinks coffee.",
      ],
    ),
    s(
      "Find the usual position",
      "Put the adverb before a main verb, but after be. In a longer verb phrase, it often follows the first helper.",
      ["often reads", "is often", "will always remember"],
      [
        "She often reads before bed.",
        "She is often tired.",
        "I will always remember this day.",
      ],
    ),
    s(
      "Ask about frequency",
      "Use How often…? You can answer with an adverb or a time phrase.",
      ["How often do/does + S + V?", "once/twice a week"],
      [
        "How often do you exercise? — Three times a week.",
        "I practise English every day.",
      ],
      "Never is already negative: I never go, not I don’t never go.",
    ),
  ],
  "short-adjective-comparisons": [
    s(
      "Compare two things",
      "Add -er to many short adjectives. Use than before the second thing.",
      ["short → shorter", "large → larger", "big → bigger", "happy → happier"],
      ["My bag is smaller than yours.", "This road is wider than that one."],
    ),
    s(
      "Compare with a whole group",
      "Use the + -est to say which has the most of a quality.",
      ["the shortest", "the biggest", "the happiest"],
      [
        "Mai is the tallest student in our group.",
        "This is the coldest day this week.",
      ],
    ),
    s(
      "Check spelling and irregular forms",
      "A final e needs only r/st. Some short vowel + consonant endings double the consonant. Learn irregular forms separately.",
      [
        "nice → nicer → nicest",
        "hot → hotter → hottest",
        "good → better → best",
      ],
      [
        "This answer is better than my first one.",
        "It is the biggest box here.",
      ],
      "Do not double the comparison: taller, not more taller.",
    ),
  ],
  "possessive-s": [
    s(
      "One owner",
      "Add ’s to a singular name or noun.",
      ["Nam’s book", "the teacher’s desk"],
      ["This is Nam’s book.", "My sister’s bike is outside."],
      "An apostrophe here shows possession, not a plural.",
    ),
    s(
      "More than one owner",
      "If the plural already ends in s, add only an apostrophe. For irregular plurals without s, add ’s.",
      ["the students’ books", "the children’s toys"],
      [
        "The students’ classroom is upstairs.",
        "The children’s shoes are by the door.",
      ],
    ),
    s(
      "One shared thing or separate things?",
      "The apostrophe can help show whether people share something.",
      ["Lan and Mai’s room = shared", "Lan’s and Mai’s rooms = separate"],
      ["Lan and Mai’s room is tidy.", "My parents’ car is blue."],
      "Ask Whose book is this? The answer can be It is Nam’s.",
    ),
  ],
  "some-any-many-much": [
    s(
      "Start with the noun",
      "Countable plural nouns take many. Uncountable nouns take much.",
      ["many books", "much water"],
      ["How many chairs do we need?", "How much rice is left?"],
    ),
    s(
      "Some or any?",
      "Some is common in positive statements. Any is common in negatives and questions.",
      ["some + noun", "not any + noun", "any…?"],
      [
        "We have some apples.",
        "We don’t have any milk.",
        "Are there any eggs?",
      ],
      "Offers and requests often use some: Would you like some tea?",
    ),
    s(
      "A small amount",
      "A few/a little means some is available. Few/little often suggests less than wanted.",
      ["a few/few + plural noun", "a little/little + uncountable noun"],
      [
        "We have a few minutes, so we can check.",
        "We have little time, so we must hurry.",
      ],
    ),
  ],
  "must-should-might": [
    s(
      "A rule, advice or a possibility?",
      "The modal changes how strong the message is.",
      ["must = necessary", "should = a good idea", "might = maybe"],
      [
        "You must wear a seat belt.",
        "You should take a break.",
        "It might rain later.",
      ],
    ),
    s(
      "Keep the base verb",
      "Do not add to or -s after these modals.",
      ["modal + V", "modal + not + V"],
      ["She should rest.", "He might not come.", "You must not enter."],
    ),
    s(
      "Not allowed is not the same as optional",
      "Mustn’t prohibits an action. Don’t have to means there is no need.",
      ["mustn’t = do not do it", "don’t have to = your choice"],
      ["You mustn’t park here.", "You don’t have to print the ticket."],
      "To ask for advice, use Should I…? To check a requirement, Do I have to…? is often natural.",
    ),
  ],
  "first-conditional": [
    s(
      "A possible future",
      "The if-part gives the condition. The other part gives the possible result.",
      ["If + present simple, will + V"],
      [
        "If it rains tomorrow, we will stay home.",
        "If you practise, you will improve.",
      ],
    ),
    s(
      "Change the order",
      "The meaning stays the same when the result comes first. Use a comma when the if-part comes first.",
      ["If…, …", "… if…"],
      [
        "We will stay home if it rains.",
        "If the shop is open, I will buy some bread.",
      ],
    ),
    s(
      "Choose the result you mean",
      "The result can use can, might or an instruction instead of will.",
      ["If + present, can/might + V", "If + present, imperative"],
      ["If you finish early, you can leave.", "If you need help, ask me."],
      "This pattern usually describes a possible future, not an unreal present. Do not normally put will in the if-part.",
    ),
  ],
  "going-to": [
    s(
      "An existing plan",
      "Use the correct form of be, then going to and the base verb.",
      ["S + am/is/are going to + V"],
      ["I am going to study tonight.", "She is going to visit her aunt."],
    ),
    s(
      "A prediction from what you see",
      "Going to can also express a prediction based on present evidence.",
      ["Look! … is going to…"],
      [
        "Look at the clouds. It is going to rain.",
        "Be careful! That glass is going to fall.",
      ],
    ),
    s(
      "Ask and make a negative",
      "Move be for a question. Put not after be for a negative.",
      ["Are you going to + V?", "S + be + not going to + V"],
      ["Are they going to travel?", "We aren’t going to move house."],
      "Compare a decision now: I’ll answer the phone. Will and going to overlap in some situations.",
    ),
  ],
  "used-to": [
    s(
      "Life was different before",
      "Used to + base verb describes a past habit or state that is no longer true.",
      ["S + used to + V"],
      [
        "I used to walk to school. Now I take the bus.",
        "This building used to be a cinema.",
      ],
    ),
    s(
      "After did, use the base form",
      "Use Did…use to? and didn’t use to in the standard pattern.",
      ["Did + S + use to + V?", "S + didn’t use to + V"],
      ["Did you use to live here?", "She didn’t use to like coffee."],
    ),
    s(
      "Do not confuse the three patterns",
      "Be used to means be familiar with. Get used to means become familiar with. Here to is followed by a noun or -ing.",
      [
        "used to walk = a past habit",
        "be used to walking = already familiar",
        "get used to walking = becoming familiar",
      ],
      [
        "I am used to getting up early.",
        "It took time to get used to the noise.",
      ],
    ),
  ],
  "as-as-and-the-same-as": [
    s(
      "An equal quality",
      "Keep the adjective or adverb in its base form between as and as.",
      ["as + adjective/adverb + as"],
      ["My bag is as heavy as yours.", "She runs as fast as her brother."],
    ),
    s(
      "A difference",
      "Use not as…as when the first thing has less of the quality.",
      ["not as + adjective/adverb + as"],
      [
        "This road is not as wide as that one.",
        "I cannot type as quickly as she can.",
      ],
    ),
    s(
      "The same kind or amount",
      "The same can stand alone or go before a noun. Use as for the comparison.",
      ["the same as", "the same + noun + as"],
      ["My answer is the same as yours.", "My bag is the same colour as yours."],
      "Say as tall as, not as taller as. Say the same as, not the same than.",
    ),
  ],
  "although-and-despite": [
    s(
      "Contrast with a full clause",
      "Although and though are followed by a subject and verb.",
      ["Although/Though + S + V, S + V."],
      [
        "Although it rained, we went out.",
        "Though she was tired, she kept reading.",
      ],
    ),
    s(
      "Contrast with a noun or -ing",
      "Despite and in spite of have the same basic meaning. They do not take a bare subject + verb clause.",
      ["despite + noun/V-ing", "in spite of + noun/V-ing"],
      [
        "Despite the rain, we went out.",
        "In spite of being tired, she kept reading.",
      ],
    ),
    s(
      "Change the structure, keep the meaning",
      "If you need a full clause after despite, add the fact that.",
      ["despite the fact that + S + V"],
      [
        "Despite the fact that it was late, we continued.",
        "It was raining, but we went out.",
      ],
      "Do not pair although with but in the usual pattern. Use either Although it rained, we went out or It rained, but we went out.",
    ),
  ],
  "question-tags": [
    s(
      "Match the helper and pronoun",
      "A positive statement usually takes a negative tag; a negative statement takes a positive tag.",
      [
        "positive, negative helper + pronoun?",
        "negative, positive helper + pronoun?",
      ],
      [
        "She is ready, isn’t she?",
        "They can’t swim, can they?",
        "You will come, won’t you?",
      ],
    ),
    s(
      "No helper? Use do, does or did",
      "Match the tense. Replace the subject with a suitable pronoun.",
      ["likes → doesn’t", "like → don’t", "liked → didn’t"],
      [
        "Lan likes tea, doesn’t she?",
        "The boys left early, didn’t they?",
        "You don’t know him, do you?",
      ],
    ),
    s(
      "Learn common special tags",
      "Some common statements have special tag patterns.",
      ["I am…, aren’t I?", "Let’s…, shall we?", "imperative…, will you?"],
      [
        "I’m next, aren’t I?",
        "Let’s go, shall we?",
        "Please close the door, will you?",
      ],
      "Never and nobody are negative in meaning: She never complains, does she? A rising voice asks for information; a falling voice often checks agreement.",
    ),
  ],
};
