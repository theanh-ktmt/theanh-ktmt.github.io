// Original study definitions and examples, not Oxford dictionary extracts.
import { vocabularyMeanings } from "./vocabulary-vi.mjs";
const groups = [
  [
    "Study and thinking",
    `analyse|v|to study something carefully|Analyse the examples before choosing an answer.
compare|v|to look for similarities and differences|Compare the two sentences carefully.
contrast|v|to show how things are different|The chart contrasts past and present forms.
identify|v|to recognise what something is|Identify the subject in each sentence.
describe|v|to say what something is like|Describe the picture in two sentences.
define|v|to explain the meaning of a word|Can you define this word simply?
summarise|v|to give the main points briefly|Summarise the story in your own words.
predict|v|to say what you think will happen|Use the title to predict the topic.
infer|v|to work out something from clues|We can infer how she feels from her reply.
conclude|v|to decide after considering information|What can we conclude from these results?
assume|v|to accept something without checking it|Do not assume every long word is difficult.
consider|v|to think carefully about something|Consider the meaning before choosing a tense.
recognise|v|to know something when you see it|I recognise that word from yesterday’s lesson.
memorise|v|to learn something so you can remember it|Memorise the phrase with an example.
review|v|to study or check something again|Review the words you found difficult.`,
  ],
  [
    "Learning habits",
    `concentrate|v|to give your full attention|I concentrate better in a quiet room.
focus|v|to give attention to one thing|Focus on one grammar point at a time.
practise|v|to repeat something to get better|Practise saying the question aloud.
prepare|v|to get ready|Prepare a few examples before the lesson.
organise|v|to put things in a useful order|Organise your notes by topic.
record|v|to write down or save information|Record one example for each new word.
highlight|v|to mark something as important|Highlight the part of the sentence that changes.
notice|v|to become aware of something|Notice where the adverb goes.
repeat|v|to say or do something again|Please repeat the last word.
remember|v|to keep something in your mind|I remember meeting her at school.
forget|v|to fail to remember|Do not forget to save your work.
understand|v|to know what something means|I understand the rule now.
mistake|n|something done or understood wrongly|This mistake is common among beginners.
progress|n|improvement over time|You are making steady progress.
confidence|n|belief in your own ability|Practice builds confidence.`,
  ],
  [
    "Communication",
    `mention|v|to speak about something briefly|She did not mention the date.
discuss|v|to talk about something together|We will discuss the answers in class.
suggest|v|to offer an idea|I suggest taking a short break.
recommend|v|to say something is a good choice|Can you recommend a useful dictionary?
persuade|v|to get someone to agree or act|She persuaded me to join the group.
convince|v|to make someone believe something|The evidence convinced us that he was right.
inform|v|to give someone information|Please inform us of any changes.
remind|v|to help someone remember|Remind me to bring the book.
reply|v|to answer a message or question|I will reply to your email tonight.
respond|v|to react or give an answer|How did she respond to the news?
express|v|to show a thought or feeling|This phrase helps you express an opinion.
explain|v|to make something easier to understand|Could you explain the difference?
pronounce|v|to say a word with particular sounds|How do you pronounce this name?
translate|v|to put words into another language|Translate the sentence into Vietnamese.
interrupt|v|to stop someone while they are speaking|Please do not interrupt the speaker.`,
  ],
  [
    "Work and plans",
    `appointment|n|an arranged meeting at a set time|I have a doctor’s appointment at three.
arrangement|n|a plan agreed with someone|We have made an arrangement to meet tomorrow.
schedule|n|a plan showing times and activities|Check the bus schedule before you leave.
task|n|a piece of work to do|Start with the easiest task.
project|n|a planned piece of work|Our class is working on a science project.
colleague|n|someone you work with|A colleague helped me prepare the report.
employer|n|a person or company that gives people jobs|Her employer offers language classes.
employee|n|a person who works for an employer|Each employee receives a training plan.
salary|n|regular pay for a job|She receives her salary every month.
profession|n|a type of work needing special training|Teaching is a demanding profession.
training|n|learning the skills needed for an activity|The new staff need more training.
requirement|n|something that is needed or expected|A valid passport is a travel requirement.
achievement|n|something good you succeed in doing|Finishing the course was a real achievement.
ambition|n|a strong wish to achieve something|Her ambition is to become a doctor.
deadline|n|the latest time for finishing something|The deadline for applications is Friday.`,
  ],
  [
    "Everyday actions",
    `arrange|v|to plan or put things in order|Let us arrange a time to meet.
avoid|v|to keep away from something|Avoid checking your phone during study time.
manage|v|to succeed in doing something difficult|We managed to finish before lunch.
achieve|v|to reach a goal|Small steps help you achieve your goal.
afford|v|to have enough money or time|I cannot afford to buy a new laptop.
allow|v|to let someone do something|The library allows students to borrow six books.
depend|v|to be affected by or need something|Our plans depend on the weather.
involve|v|to include as a necessary part|The course involves a lot of reading.
require|v|to need something|This task requires careful planning.
provide|v|to give something that is needed|The website provides clear examples.
support|v|to help someone or something|Her friends support her decision.
encourage|v|to give someone confidence to act|Our teacher encourages us to ask questions.
prevent|v|to stop something from happening|Regular breaks can help prevent tiredness.
protect|v|to keep something safe|Use a strong password to protect your account.
reduce|v|to make something smaller or less|Walking can reduce stress.`,
  ],
  [
    "Useful descriptions",
    `accurate|adj|correct and without mistakes|Check that the information is accurate.
appropriate|adj|suitable for a situation|Choose an appropriate word for a formal email.
available|adj|ready to be used or obtained|The book is available online.
aware|adj|knowing that something exists|Be aware of the difference in meaning.
capable|adj|able to do something|She is capable of solving the problem.
certain|adj|sure that something is true|Are you certain about the date?
common|adj|happening or found often|This is a common spelling mistake.
complex|adj|having many connected parts|Start with simple examples before complex ones.
convenient|adj|easy or suitable for your needs|Is tomorrow a convenient time to call?
effective|adj|producing the result you want|Short daily practice can be effective.
efficient|adj|working well without wasting time or energy|A clear plan makes your study more efficient.
essential|adj|very important or necessary|Sleep is essential for good health.
familiar|adj|known because you have met it before|This pattern looks familiar.
flexible|adj|able to change to suit different needs|We need a flexible study plan.
independent|adj|able to act without help from others|The course encourages independent learning.`,
  ],
  [
    "More useful descriptions",
    `likely|adj|expected or probable|Rain is likely this afternoon.
obvious|adj|easy to see or understand|The difference is not always obvious.
ordinary|adj|normal and not special|The story follows an ordinary family.
particular|adj|specific rather than general|Do you have a particular question?
practical|adj|useful in real situations|The lesson offers practical advice.
previous|adj|happening before the present one|Review the previous chapter first.
recent|adj|happening not long ago|Have you read any recent news?
relevant|adj|connected to the topic|Choose examples that are relevant to your life.
similar|adj|almost the same but not exactly|These words have similar meanings.
specific|adj|clear and exact|Give a specific example.
suitable|adj|right for a person or purpose|Is this book suitable for beginners?
temporary|adj|lasting for a short time|This is a temporary change to the schedule.
typical|adj|usual for a person or situation|This is a typical exam question.
unusual|adj|different from what is normal|That is an unusual way to solve the problem.
valuable|adj|useful or worth a lot|Your feedback is valuable.`,
  ],
  [
    "Travel and places",
    `abroad|adv|in or to another country|She hopes to study abroad next year.
accommodation|n|a place to stay|We booked accommodation near the station.
destination|n|the place you are travelling to|Our final destination is a small coastal town.
departure|n|the act or time of leaving|The departure time is printed on the ticket.
arrival|n|the act or time of reaching a place|Please call us on arrival.
journey|n|travel from one place to another|The journey takes about two hours.
route|n|the way from one place to another|This route avoids the busy road.
direction|n|the way someone or something moves|We walked in the wrong direction.
distance|n|the space between two places|What is the distance from here to the station?
entrance|n|the way into a place|Meet me at the main entrance.
exit|n|the way out of a place|Keep the emergency exit clear.
local|adj|in or near a particular area|Ask a local resident for directions.
remote|adj|far from towns or other people|They live in a remote village.
crowded|adj|full of people|The bus is crowded in the morning.
delay|n|a period of waiting because something is late|There was a short delay before departure.`,
  ],
  [
    "Health and daily life",
    `balanced|adj|having suitable amounts of different things|Try to eat a balanced diet.
habit|n|something you do regularly|Reading before bed is a useful habit.
routine|n|your usual order of daily activities|Exercise is part of my morning routine.
symptom|n|a sign of an illness|A cough can be a symptom of a cold.
treatment|n|care used to help an illness or injury|She is receiving treatment for her knee.
recover|v|to become well again|He needs time to recover from the illness.
injury|n|damage to the body|The player missed the match because of an injury.
patient|n|a person receiving medical care|The doctor spoke to each patient.
healthy|adj|well and not ill|Regular exercise helps you stay healthy.
mental|adj|connected with the mind|Rest is important for mental health.
physical|adj|connected with the body|Walking is a simple form of physical activity.
energy|n|the strength needed to be active|I have more energy after a good night’s sleep.
pressure|n|worry caused by demands on you|Students can feel pressure before exams.
stress|n|worry caused by difficult situations|Taking a break can help reduce stress.
benefit|n|a helpful result or advantage|One benefit of walking is better fitness.`,
  ],
  [
    "Society and the environment",
    `access|n|the chance or right to use something|All students need access to good learning materials.
behaviour|n|the way a person acts|The rules encourage respectful behaviour.
citizen|n|a person belonging to a country|Every citizen has rights and responsibilities.
volunteer|n|someone who works without pay to help|A volunteer showed us around the centre.
resource|n|something useful that you can use|Water is an important natural resource.
pollution|n|harmful material added to the environment|Air pollution affects people’s health.
climate|n|the usual weather of a place|The region has a warm climate.
species|n|a group of similar living things|The island is home to several rare species.
wildlife|n|animals and plants living in nature|The park protects local wildlife.
sustainable|adj|able to continue without using up resources|The city is investing in sustainable transport.
renewable|adj|naturally replaced so it can be used again|Wind is a renewable source of energy.
conservation|n|protection of nature and resources|The group works on forest conservation.
waste|n|things that are no longer wanted|Please put food waste in this bin.
consume|v|to use or eat something|Old appliances often consume more electricity.
contribute|v|to give or do something to help|Everyone can contribute to a cleaner neighbourhood.`,
  ],
  [
    "Academic words",
    `approach|n|a way of dealing with something|Try a different approach to the problem.
aspect|n|one part of a situation or idea|We discussed one aspect of the plan.
concept|n|a general idea|Use a diagram to explain the concept.
context|n|the situation around a word or event|The context helps us understand the word.
factor|n|something that affects a result|Time is an important factor in this decision.
feature|n|an important part or quality|Search is a useful feature of this website.
function|n|the purpose or job of something|What is the function of this button?
method|n|a way of doing something|This method helps me remember new words.
process|n|a series of actions leading to a result|Learning is a gradual process.
principle|n|a basic idea or rule|The same principle applies to other examples.
range|n|a set of different things or values|The course covers a wide range of topics.
research|n|careful study to find new information|The report presents recent research on sleep.
response|n|an answer or reaction|We received a quick response to our question.
structure|n|the way parts are put together|Look at the structure of the sentence.
theory|n|an idea that explains how something works|The examples help connect theory with practice.`,
  ],
  [
    "Linking ideas",
    `therefore|adv|for that reason|The road is closed; therefore, we must turn back.
however|adv|used to introduce a contrasting idea|The task is simple. However, it takes time.
moreover|adv|used to add another supporting point|The room is spacious. Moreover, it is close to the station.
nevertheless|adv|despite what was just said|The work was difficult. Nevertheless, we finished on time.
otherwise|adv|if not or in a different situation|Leave now; otherwise, you may miss the bus.
whereas|conj|used to compare two different facts|I prefer tea, whereas my sister likes coffee.
meanwhile|adv|during the same time|I will prepare the slides. Meanwhile, you can check the figures.
consequently|adv|as a result|The train was late. Consequently, we missed the start.
eventually|adv|after a long time or many events|We eventually found the right address.
gradually|adv|slowly over a period of time|Her confidence gradually improved.
particularly|adv|especially|I find this example particularly useful.
probably|adv|very likely|We will probably arrive before lunch.
approximately|adv|not exactly but close to a number|The journey takes approximately one hour.
frequently|adv|often|These words frequently appear together.
rarely|adv|not often|She rarely misses a class.`,
  ],
];
export const extraVocabulary = groups.flatMap(([topic, text], group) =>
  text.split("\n").map((line, i) => {
    const [term, pos, definition, example] = line.split("|");
    return {
      id: `extra-${group + 1}-${i + 1}`,
      term,
      pos,
      definition,
      meaning: vocabularyMeanings[term],
      example,
      topic,
    };
  }),
);
