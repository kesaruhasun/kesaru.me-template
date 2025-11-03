
import type { NavLink, Project, Article, SkillCategory, TimelineItem, SocialLink } from '@/types';
import { Github, Twitter, Linkedin, Instagram, Facebook, Code } from 'lucide-react';

export const NAV_LINKS: NavLink[] = [
  { href: '/', label: 'Home' },
  { href: '/ventures', label: 'Projects' },
  { href: '/chronicles', label: 'Blog' },
  { href: '/about', label: 'About' },
  { href: '/beacon', label: 'Contact' },
];

export const PROJECTS: Project[] = [
  {
    id: 'tekkeys-v1',
    title: 'Tekkeys: Building the Future, Guiding the Present',
    description: 'A dual-mission company focused on building specialized AI Agentic Systems and operating as an AI Automation Agency to help businesses integrate advanced solutions.',
    technologies: ['AI', 'Automation', 'Consulting'],
    link: 'https://tekkeys.com',
    articleLink: '/chronicles/the-tekkeys-story',
    imagePlaceholderId: 'tekkeys-cover',
  },
  {
    id: 'autopost-v1',
    title: 'AutoPost: The First God in the Pantheon',
    description: 'An end-to-end AI Agentic System that automates the entire content workflow, from raw idea to multi-platform deployment, with a focus on Low-Resource Languages.',
    technologies: ['AI Agent', 'Multimodal AI', 'Automation'],
    link: 'https://autopost.tekkeys.com',
    articleLink: '/chronicles/autopost-the-first-god',
    imagePlaceholderId: 'autopost-cover',
  },
];

export const ARTICLES: Article[] = [
    {
    slug: 'how-i-ended-up-here',
    title: 'How I Ended Up Here',
    excerpt: 'The story of how I balanced student life, discovered Ikigai, and built an AI startup. A personal journey of passion, automation, and finding my path at SLIIT.',
    date: '2024-11-15',
    category: 'Reflections',
    tags: ['Personal Journey', 'Student Entrepreneur', 'AI', 'Automation', 'Startup'],
    imagePlaceholderId: 'how-i-ended-up-here-cover',
    content: `
      <h2>How I Ended Up Here</h2>
      <p>One imagines a fair few people have wondered how on earth I ended up here: a student at SLIIT university in Kandy, all while nursing a pre-revenue startup. And, perhaps, what I intend to do next. I am quite sure I shall not be sharing <em>too</em> much about that last point, but I can certainly share the story of the journey and a few things I learned along the way.</p>
      <p>So, as you may know by now, I am Kesaru (මම Kesaru). You may call me whatever you please. And if you’ve happened upon <a href="/chronicles/pigs-can-fly">a previous article of mine</a>, you might even know the story behind my name.</p>
      <p>I was educated at Mahinda Rajapaksha College in Homagama. I completed my O/Levels and then, as one does, moved directly onto my A/Levels. It was during that time I was faced with that rather enormous question, a huge career decision. I hadn’t the faintest idea what the world would look like, but I felt quite strongly that selecting my A/Level stream deserved some serious thought.</p>
      <p>When I posed the question to my father, he didn't so much give me an answer, and he certainly didn't push me towards anything. He did, however, point out the various benefits of the Engineering or Science fields. Instead of advising me directly, he suggested I place a call to my Aunt, his sister, who happens to have a science major. Well, I expected a perfectly illuminating answer from her, too, but as it happens, one wasn't forthcoming.</p>
      <p>But for better or worse, back then I was following a chap on YouTube named <a href="https://www.youtube.com/@aliabdaal" target="_blank" rel="noopener noreferrer">Ali Abdaal</a>, who spoke about a Japanese concept called <em>Ikigai</em>.</p>
      <p>Somehow, I had a good deal of time on my hands, and, it must be said, a rather good ability to pirate things. I also had an old tablet that could be used for little else <em>but</em> reading. So, I 'acquired' a digital copy of the <em>Ikigai</em> book and found myself falling completely in love with the idea. If you’re curious about my pirating websites or sources, you are more than welcome to send me a message on <a href="https://www.instagram.com/kesaruhasun/" target="_blank" rel="noopener noreferrer">Instagram</a> or <a href="https://x.com/KesaruHasun" target="_blank" rel="noopener noreferrer">X</a>. In the near future, I plan to have a Discord group and a Reddit page for precisely these sorts of queries, which will all be announced on my website.</p>
      <p>You can, of course, find a summary of the book anywhere on the internet. But for me, it was transformative. I found a passion and a reason for living; something that brings meaning and joy, and is, one is told, the key to a happier, longer life. It taught me that finding your 'why' is the only way to have the passion to stick with it, and that a happy life comes from finding where your passion, mission, vocation, and profession all meet.</p>
      <p>This passion, I learned, is quite different from a mere dream. It took me some time to grasp the distinction, but I was lucky. I had this wonderful, driving passion for Artificial Intelligence. I simply had to learn about it. Back then, AI wasn't quite the 'thing' it is today. ChatGPT and its cousins hadn't yet arrived.</p>
      <p>What motivated me, then? Funnily enough, it was <a href="https://share.google/SZPljy4kFTwBGJwmA" target="_blank" rel="noopener noreferrer">Sophia the Robot</a>. I was so utterly intrigued by the idea of building such an intellectual, responsive creation. I thought to myself, 'I should very much like to be one of the people who helped build that. I'd like to be the chap who developed it behind the doors.'</p>
      <p>To do that, I questioned what I needed to become. I began learning everything I could about machine learning and artificial intelligence. During my A/Levels, I read a book called <em><a href="https://www.amazon.com/Hello-World-Being-Human-Algorithms/dp/039363499X" target="_blank" rel="noopener noreferrer">Hello World</a></em> by Professor Hannah Fry. My goodness, I absolutely adore her. I suppose one could say I have rather a crush on her. Her book talked about AI and its applications. Back then, these 'large language models' weren't really a topic of conversation. Google DeepMind was the frontier, and they were focused on several different fields. Then I heard about OpenAI, co-founded by Elon Musk, and so I looked into it. Their projects were fascinating, but I never expected a large language model to be released by them. In truth, they had one even then, but it wasn't famous, nor was it the familiar, chat-like tool we know today.</p>
      <p>In Sri Lanka, there really were only two options for mastering AI. There was the newly introduced AI faculty at Moratuwa, and Data Science at SLIIT. Sometime later, SLIIT introduced an IT Specialisation in AI.</p>
      <p>So, after my A/Levels, I had two choices. I knew my results were not going to be quite good enough. I knew that to study AI at Moratuwa, I would need to do a 'second shy' and re-sit my exams, and even then, I would need crazily good results.</p>
      <p>And then, for some reason, after studying for a couple of months for that second attempt, I applied for a job. By some stroke of good fortune, I was selected by a company involved in networking. I truly enjoyed it. I mean, I <em>really</em> did.</p>
      <p>I loved it so much, in fact, that I ended up automating most of my own tasks. It reached a point where I could simply execute one script and let it run quietly in the background. It was then that I fell properly in love with automation, and I knew my main target must be to create effective automation systems.</p>
      <p>Then I applied for this thing called the <a href="https://www.mohe.gov.lk/index.php?option=com_content&view=article&id=348:interest-free-student-loan-scheme&catid=48&lang=en&Itemid=331" target="_blank" rel="noopener noreferrer">Interest-Free Student Loan Scheme</a>. It was a complete game changer. I never expected to be selected. At the beginning of 2025, I was incredibly stressed and felt I couldn't work things out. But, lo and behold, I <em>was</em> selected, and I got into SLIIT Kandy. At the time, I considered this a rather bad result. But now, I find I am genuinely enjoying it.</p>
      <p>As soon as I was accepted, I quit my job. I had about four to six months of 'in-between' time before university began. During that period, I was trying to build an automation system. I met my friend <a href="https://www.linkedin.com/in/daninanayakkara/" target="_blank" rel="noopener noreferrer">Danidu Nanayakkara</a> and joined a few startup communities.</p>
      <p>I applied with the project I'd been building on the side, an automation agent called <a href="https://autopost.tekkeys.com/" target="_blank" rel="noopener noreferrer">AutoPost</a>. This project became my startup (you can find our main site at <a href="https://tekkeys.com/" target="_blank" rel="noopener noreferrer">Tekkeys.com</a>), and it was then selected for <a href="https://neoventures.lk/" target="_blank" rel="noopener noreferrer">Neo Ventures</a>, a national incubator program cohort session. Through that, I was able to go to so many places and meet so many people. I spent time at Trace, joined Disrupt Asia, and got a chance to join the Fintech Summit.</p>
      <p>Honestly, the biggest thing I learned from all that was that the 'big, scary' startup world is just people. It's not as hard or as intimidating as everyone makes out, and scaling up isn't as frightening as it sounds. It just taught me that you just have to be consistent, work constantly on what you're passionate about, and simply do the work. I'll be updating my blog on all those events, so do stay tuned for that.</p>
      <h3>So, Where Am I Now?</h3>
      <p>So, I'm finally at SLIIT Kandy.</p>
      <p>And a funny thing happened. After all the chaos of incubators and networking, I've found I really enjoy the student life. It's not just the lectures. There's something... <em>clean</em> about coming back to the books, to the quiet, honest work of solving a couple of equations. It wakes up my brain in a way the startup world can't.</p>
      <p>That's what I meant about 'breaking stupid rules.'</p>
      <p>My passion isn't really for breaking rules; it's for 'reducing the noise.' In the startup world, 'noise' is anything that stops you from building. But here, I'm finding the 'rules' of mathematics and engineering aren't noise at all. They're the foundation.</p>
      <p>Juggling two lives? Honestly, it's not a huge deal. I've been on this path before, so I know the terrain.</p>
      <p>So that's me, right now. A founder, back in a classroom. Finding the same quiet satisfaction in a solved equation as I do in a working script. Both are just different ways of deleting the noise, trying to find the one, best path forward.</p>
    `
  },
  {
    slug: 'the-automation-paradox',
    title: 'The Automation Paradox',
    excerpt: 'Why fear, not complexity, is the biggest threat to business. A look into the core of automation and the resistance holding companies back.',
    date: '2024-11-10',
    category: 'Technology',
    tags: ['Automation', 'AI', 'Business Strategy', 'Python', 'Fear'],
    imagePlaceholderId: 'automation-paradox-cover',
    content: `
      <h2>The Automation Paradox: Why Fear, Not Complexity, is the Biggest Threat to Business</h2>
      <p><strong>Today, I want to talk about my obsession: Automation.</strong> It is the core reason I fell in love with Computer Science. It all started with a simple, profound realization: <strong>Programming makes life easier.</strong> You speak to a non-living creation, command it to perform a complex set of tasks, and it executes them perfectly. Commanding something to just <em>do the work</em>—it's amazing.</p>
      <p>This passion was initially driven by strategic laziness. I never liked doing repetitive mathematics, reading the same lessons twice, or any mundane task. My brain, that fascinating organ, required me to recall things, but my instinct was always to <strong>automate the boredom.</strong></p>
      
      <h3>The Python Deep Dive</h3>
      <p>When I was around <strong>Grade 8</strong>, after some initial foundational work with Google CS First, I turned to the world of <strong>Python</strong>. That decision wasn't accidental; it was based on seeking out the language that could truly do anything.</p>
      <p>I started learning Python around age 12, and it quickly became my obsession. I was consumed by the possibilities—building GUIs, creating games, and developing applications that brought my ideas to life. That early mastery of Python is the fundamental technical skill that underpins every automation project I touch today.</p>
      
      <h3>The Gritty Reality of IT and the Paradox</h3>
      <p>After leaving school, I gained crucial, real-world knowledge working at a major web hosting company. This period was invaluable: I learned not just about <strong>web applications</strong> and <strong>networks</strong>, but also the gritty reality of production environments. I mastered debugging <strong>PHP, NodeJS, and MERN</strong> stacks, became proficient in <strong>Linux</strong> terminal environments (my love for Ubuntu is still strong!), and handled the operational reality of problem-solving.</p>
      <p>But that job also showed me the paradox:</p>
      <ol>
          <li><strong>Fear:</strong> Companies had countless tasks that <em>could</em> be automated, but they were afraid. They feared what they didn't know and resisted change.</li>
          <li><strong>Laziness:</strong> They were too lazy or inertial to invest the time to look into implementing automation.</li>
      </ol>
      <p>This confirmed my belief: <strong>In two years, the businesses that do not get accustomed to AI automation will be destroyed.</strong> The arrival of robust AI won't gently displace jobs—it will obliterate the efficiency gap between those who automate and those who don't.</p>
      
      <h3>Building the Pantheon of Automation</h3>
      <p>I decided to stop fighting that paradox and enter the market to solve it. My knowledge of software development, combined with my childhood vision, drives my company, <a href="https://tekkeys.com" target="_blank" rel="noopener noreferrer">Tekkeys</a>, and our first product, <a href="https://autopost.tekkeys.com" target="_blank" rel="noopener noreferrer">AutoPost</a> (the social media AI generation tool).</p>
      <p>My supreme goal remains unchanged: to create companies that are fully automated, where entrepreneurs become <strong>SOLOpreneurs</strong> supported by a suite of intelligent AI agents—the <strong>gods that are creating the gods</strong>.</p>
      <p>This journey—from a curious kid consumed by Python to a founder building AI Agentic Systems—is built on a simple commitment: <strong>to keep learning, keep building, and keep pushing past the fear of automation.</strong> I know I will succeed, and I am willing to put in the effort, adapt, and learn from every failure to achieve my goal of a 5-figure income by next year.</p>
      <p>Automation isn't the future—it's already here. And I'm not just preparing for it; <strong>I'm actively creating it.</strong></p>
    `
  },
  {
    slug: 'pigs-can-fly',
    title: 'Pigs can fly',
    excerpt: 'A personal story about identity, conformity, and the fundamental, horizon-breaking truth of the human spirit.',
    date: '2024-11-05',
    category: 'Reflections',
    tags: ['Personal', 'Philosophy', 'Identity', 'Creativity', 'Funny Boy'],
    imagePlaceholderId: 'pigs-can-fly',
    content: `
<p>A rather wonderful new website, this, which I only began yesterday. And yet, I find myself possessed by a peculiar urge to write and upload something about <em>myself</em> every single day, purely for the sake of consistency. (I am, by the way, a rather good writer.) Today, then, I shall set down my own story. This isn't about my company, but rather about something I believe in with a conviction that is, perhaps, a little startling.</p>
<p>The tale begins, as so many do, in the first years of primary school. I was never what one might call a 'social butterfly'. I always had this... <em>thing</em>... with people. To be blunt, I simply couldn't grasp the common currency of their conversation. The "what did you have for dinner?" or the "how are you feeling?" or, heaven help us, the "how's the weather?" You know, small talk. As a result, I was not, to put it mildly, a socially adapted child. My comforts were reading and writing, and I lived quite happily in my own world.</p>
<p>"A world of fantasy," my father used to call it. A kind description, but one I must dispute. I've rather come to believe that <em>other</em> people are the ones living in a fantasy. Theirs is a world where they have been told precisely how to act and what to do; a world where thinking beyond the prescribed lines is frightfully bad form. It is a world where they cannot distinguish truth from a lie, or fiction from science; a world where a falsehood is readily embraced if it just <em>sounds</em> more interesting than the truth. A world where, thanks to the 'Halo Effect', if someone is famous, almost everything they say is inexplicably deemed true. A world where people fight over their differences, even when those differences harm no one, and brawl over things they cannot prove even exist.</p>
<p>My world, or so I felt, was different. In <em>my</em> world, I was open to any possibility. I was always open to chance. I simply wanted to know how things had <em>actually</em> happened in the past. Eventually, however, I figured something out: the sort of people I wanted to live with either didn't exist or were nowhere to be found in my particular part of the world—a developing country, and not even the urban bit of it, which is where I resided.</p>
<p>So, I kept reading. And reading. I didn't necessarily <em>accept</em> everything I read or was told, but I acknowledged it. I understood the possibilities. I used to say I'd read a great many books... until, of course, I met people who had read a great many more. A humbling, but necessary, education.</p>
<p>Now, back to the story. I was, I suppose, not a fully functioning child. I was dreadful at sports and that sort of thing. I also had asthma when I was young, which meant I was unwell a good deal of the time.</p>
<p>My primary school belonged to the army; it was maintained and built by them, initially for the children of soldiers. I always enjoyed my time there. It was a beautiful school, wonderfully green. We had a garden of tall trees—I can't recall their exact type, but they were splendidly tall and green. I remember some jack trees in the midst of it all. The first day my parents and I visited, one of them asked, "Do you like the school?" I simply nodded. I recall now it was mostly because of those trees and the lovely, cooling chilliness they provided.</p>
<p>Then, when I was in grade 2, the principal changed. The new one was a lady. One day, I was going to see those trees, and... they were gone. All of them. Pulled up by a backhoe. They just lay there on the school grounds. I couldn't understand why they would do such a thing. It later turned out it was to make an assembly ground near the principal's office. But to cut down fifteen-odd tall, beautiful trees for <em>that</em>?</p>
<p>I was sad, but at the same time, I must admit, I was interested. I had never seen the roots of a big tree before. They hadn't been cut down, you see, they had been <em>pulled</em> from the ground, so one could see the entire, sprawling root system. I went to have a closer look.</p>
<p>About five minutes later, while I was staring intently at the roots, things suddenly went dark. It turned out someone had pushed me into one of the pits left by the trees. The pit was taller than me, much taller. Well, I did scream, but there was rather no point; it was the school interval. So, I just stayed in there. I don't remember what I was thinking, but I do know I wasn't afraid. I just... stayed. I also don't remember who eventually fished me out, though I have a vague, fond remembrance of my good friend Malindu being involved.</p>
<p>Somehow, I made it back to the classroom. I had no idea what I looked like, nor did I particularly care, but my uniform was caked in mud. The teacher—an older woman, who was due to retire after our year—commanded that I could not stay in that state. I had to change my clothes, and another kind aunty provided me with some. But later that day, the teacher began a speech. A speech that depicted, in great detail, how utterly dirty and disgusting pigs are. How they ate mud. It was a Buddhist school, and she even implored us not to eat pork, so loathsome were they. And then, for better or worse, she pointed to <em>me</em> as the exemplar of the pig.</p>
<p>From that day on, I became "the pig."</p>
<p>I didn't agree with my teacher, though. I had read or heard somewhere that in terms of organs, skin, and muscles, humans and pigs share a remarkable resemblance. According to the records of cannibals (a curious reading list, I'll admit), human flesh tastes much the same as pork. And pigs, I mused, have a certain freedom, don't they? They just play in the mud, without a care, even if in a few hours they might be destined for an oven.</p>
<p>So, my friends started calling me "pig," and the teacher did too. I suppose I had both the freedom and the validation to think like one. I gave it a shot. And, somehow, it made me happy. Whenever I had something to decide, I would ask myself, "What would the pig do?" I remember my friend Hansini once asked me, if I could be any animal, what would I be? I said, "A pig." (This isn't <em>strictly</em> true; my favourite animal is the Kangaroo. Pig is perhaps third or fourth. Oh, wait, no, I change my answer. If I wanted a <em>pet</em>, I'd have a Blue Whale.) My friends all laughed, of course, and asked why. I gave them my answer: freedom. I later realised the correct answer was "blue whale," but I knew precious little about them back then.</p>
<p>There is another aspect to this story. It's about my identity. As I grew older, I figured out that I see things differently than other people. Of course, everyone does, to an extent. But the things a majority might consider 'beautiful' or 'sexy', I simply... don't. It didn't take long to figure out what I was, but I never bothered to label it. I just let it be me. Let it be Kesaru.</p>
<p>I've always rather liked my name. My father, a bit of a wonderful geek who adored poetry, took it from the The Starling's Message, a work of great significance in Sinhala literature. My name became, as a result, very unique. I've yet to find anyone else with it. Now, at twenty, I feel that if someone else <em>did</em> have the same name, they'd surely have been named after me. (A harmless, if slightly grandiose, little thought.)</p>
<p>In the course of this self-discovery, I stumbled upon a book: <a href="https://share.google/B0gMy9vFvjTZqkCrD" target="_blank" rel="noopener noreferrer">Funny Boy</a> by <a href="https://share.google/JPCAbLzcVsCQ77kkW" target="_blank" rel="noopener noreferrer">Shyam Selvadurai</a>. It was the first novel that truly seemed to resemble my own story. And its first chapter? It was titled '<a href="https://www.litcharts.com/lit/funny-boy/1-pigs-can-t-fly" target="_blank" rel="noopener noreferrer">Pigs Can't Fly</a>'. In it, the protagonist Arjie asks why he can't be something unusual, something not dictated by society. His mother replies, "<strong>because the sky is so high and pigs can’t fly.</strong>"</p>
<p>That quote stayed with me for a very long time. I thought about it. A few millennia ago, in terms of flying, we humans were no better off than pigs. Given that we're made of rather similar stuff, one could say we <em>are</em> pigs, in a manner of speaking. But some of these "human pigs" believed so fervently that the sky was <em>not</em> so high after all. They believed it with such thorough, unshakeable conviction that, for all of us, it became true.</p>
<p>Human pigs began to fly. It didn't matter how fat we were, what gender we possessed, what colour we were, or what our preferences might be. <em>Anything</em> could fly, because some pigs simply believed the sky was not an insurmountable barrier. And fly we did. We didn't just fly; we utterly shattered the horizons.</p>
<p>And we are still breaking them. All because some people managed to strip away all the stupid, distracting noise—everything apart from the fundamental rules defined by the universe (what some call 'physics')—and gave themselves the freedom to wonder, to question, to reason, and to build.</p>To ourselves, we are pigs. Among ourselves, we have pigs who possess the freedom to do things. To be whatever we want and to make this world an amazing place. And those pigs <em>will</em> fly. As for the pigs who feel bound, who live in fear of those stupid, man-made rules (distinct from the universal ones, of course), I say this: do not be afraid to break them. You might just be the next person to break the horizon.</p>
<p>I believe that everyone in this world is, at heart, a pig. Please, find your pig. And be one. My goal is for everyone to find their pig and make this world a beautiful, colourful place. Just as a pig would enjoy it.</p>
<p>And so, we arrive at the rather splendid and inescapable conclusion. <strong>Pigs can fly.</strong> I am utterly serious. This isn't some whimsical notion, no flight of fancy, if you'll pardon the pun. It is the fundamental, horizon-breaking truth of the human spirit. It is the engine of all our progress. So, I implore you, <em>believe</em> it. Believe it as thoroughly and steadfastly as you believe in the sky itself. For in that belief... well, everything becomes possible.</p>
<blockquote>'Sky is not that high, pigs can fly'<br>Courtesy to <a href="https://share.google/JPCAbLzcVsCQ77kkW" target="_blank" rel="noopener noreferrer">Shyam Selvadurai</a> the book <a href="https://share.google/B0gMy9vFvjTZqkCrD" target="_blank" rel="noopener noreferrer">Funny Boy</a>.</blockquote>
    `
  },
  {
    slug: 'the-tekkeys-story',
    title: 'The Tekkeys Story: The Gods Creating the Gods',
    excerpt: 'The origin story of Tekkeys, our dual mission, and our flagship AI Agentic System, AutoPost. Discover how we are building the pantheon of automation.',
    date: '2024-11-01',
    category: 'Ventures',
    tags: ['Tekkeys', 'AI', 'Automation', 'Startups', 'AutoPost'],
    imagePlaceholderId: 'tekkeys-cover',
    content: `
<h2>The Origin and Core Mission</h2>
<p><strong><a href="https://tekkeys.com" target="_blank" rel="noopener noreferrer">Tekkeys</a></strong> is the company Inusha and I founded because we saw a massive problem that needed solving—not just with a single app, but with a whole new approach to automation. Initially, we're based right here in <strong>Sri Lanka</strong>, but the problems we solve are global.</p>
<p>Our mission is now defined: <strong><a href="https://tekkeys.com" target="_blank" rel="noopener noreferrer">Tekkeys</a> is the Pantheon of Automation.</strong> We are the architects. We build the infrastructure, and we create <strong>AI Agentic Systems</strong> that act as intelligent partners to eliminate every repetitive task possible. When we talk about our agents, we mean it: <strong>we are the Gods creating the Gods.</strong></p>
<p>But here’s the smart bit: As we build these complex systems, we've developed crucial, real-world expertise in advanced AI orchestration and reliable deployment. So, <a href="https://tekkeys.com" target="_blank" rel="noopener noreferrer">Tekkeys</a> also operates as an <strong>AI Automation Agency</strong>. We leverage that deep, specialized knowledge to <strong>provide expert support and guidance</strong>—think of us as consultants who are actually <em>in the trenches</em> building complex AI solutions</p>
<p>We help others understand how to properly automate their toughest challenges. It's a dual mission: we build the future of AI automation, and we help local businesses integrate those solutions today.</p>

<hr class="my-6 border-border" />

<h3>Our Flagship Product: AutoPost</h3>
<p>Our first massive venture is <strong><a href="https://autopost.tekkeys.com" target="_blank" rel="noopener noreferrer">AutoPost</a></strong>. This is our initial testament to our philosophy.</p>
<p><a href="https://autopost.tekkeys.com" target="_blank" rel="noopener noreferrer">AutoPost</a> is an <strong>end-to-end AI Agentic System</strong> that proves our core belief. It takes the entire manual, chaotic content workflow off your desk:</p>
<ul>
    <li class="mb-2"><strong>The Agentic Difference:</strong> Our system automates the decision-making. It takes raw inputs, conducts a <strong>contextual conversation</strong> to refine the message, and performs autonomous quality control (like optimizing low-quality images).</li>
    <li class="mb-2"><strong>The LRL Moat:</strong> We ensured our system's divine power had local roots. We cracked the code on <strong>Low-Resource Languages (LRLs)</strong>, guaranteeing crucial <strong>cultural accuracy and linguistic fidelity</strong> in <strong>Sinhala and Tamil</strong> content—a level of nuance that no generic global platform can touch.</li>
    <li><strong>The Execution:</strong> Our agents instantly deploy tailor-made campaigns across <strong>20+ social media platforms</strong> from one click, proving the power of autonomous scaling.</li>
</ul>

<hr class="my-6 border-border" />

<h3>Team, Credibility, and Technical Foundation</h3>
<p>Our credibility rests on the technical foundation and strategic backing we've secured:</p>
<ul>
    <li class="mb-2"><strong>The Architects (The Gods):</strong> We are <strong><a href="https://www.linkedin.com/in/kesaruhasun/" target="_blank" rel="noopener noreferrer">Kesaru Hasun</a></strong> (SLIIT) and <strong><a href="https://www.linkedin.com/in/inusha-gunasekara-9996632a5/" target="_blank" rel="noopener noreferrer">Inusha Thathsara</a></strong> (University of Moratuwa). Our expertise covers system architecture and advanced ML/Agent development.</li>
    <li class="mb-2"><strong>Strategic Backing:</strong> We are backed by the <strong><a href="https://startup.google.com/" target="_blank" rel="noopener noreferrer">Google for Startups Cloud Program</a></strong>, the local <strong><a href="https://neoventures.lk" target="_blank" rel="noopener noreferrer">NEO VENTURES Incubator</a></strong>, and the <strong><a href="https://fi.co" target="_blank" rel="noopener noreferrer">Founder Institute (FI.CO)</a></strong>. This confirms our model is viable and our architecture is scalable.</li>
    <li><strong>Financial Strategy:</strong> Our model has successfully pivoted to <strong>sustainable, consumption-based pricing</strong> (starting at <strong>$19/month</strong>) to guarantee a minimum <strong>60% gross margin</strong>, proving that our high-value Agentic Systems are financially viable.</li>
</ul>
    `
  },
  {
    slug: 'autopost-the-first-god',
    title: 'AutoPost: The First God in the Pantheon',
    excerpt: 'A look at AutoPost, the AI Agentic System built to solve the content crisis by automating the entire workflow from idea to deployment.',
    date: '2024-10-28',
    category: 'Ventures',
    tags: ['AutoPost', 'AI Agent', 'Automation', 'Content Creation'],
    imagePlaceholderId: 'autopost-cover',
    content: `
<h2>The Necessity of Creation</h2>
<p>You know the moment, don't you? That sheer, draining frustration of the Content Crisis. The realization that entrepreneurs are losing hours every day to the same tedious, fragmented ritual: jumping between design, writing, editing, and scheduling apps just to publish a single post. This chaos was an affront to the efficiency <a href="https://www.linkedin.com/in/inusha-gunasekara-9996632a5/" target="_blank" rel="noopener noreferrer">Inusha</a> and I valued. We saw the systemic failure, and we knew the solution couldn't be just another app; it had to be the first Agentic God—a system capable of autonomy.</p>
<p><a href="https://autopost.tekkeys.com" target="_blank" rel="noopener noreferrer">AutoPost</a> is the direct result of that necessary creation. It is the first powerful demonstration of our core philosophy: eliminating the human cost of repetitive tasks completely.</p>
    
<hr class="my-6 border-border" />
    
<h2>The Agentic Spark: Replacing the Workflow</h2>
<p><a href="https://autopost.tekkeys.com" target="_blank" rel="noopener noreferrer">AutoPost</a> is far more than a tool; it is an end-to-end AI Agentic System designed to remove the entire, painful content workflow from your life. We built it to embody true digital intelligence:</p>
<ul class="space-y-3">
<li><strong>Autonomous Intelligence:</strong> The agent is given a raw, messy input—a simple idea or a low-quality photo—the kind of input that would make any human assistant groan. The Agent takes control, using sophisticated multimodal AI to instantly understand the user's intent.</li>
<li><strong>The Contextual Conversation:</strong> This is where the magic of the Agent shines. If the input is unclear, it initiates a brief, critical contextual conversation with the user to clarify the message, tone, and goals. It eliminates the back-and-forth and prevents errors before they happen.</li>
<li><strong>Built-in Quality Control:</strong> The agent applies its own professional judgment, autonomously optimizing and tailoring low-quality images and messy text. It ensures the final output is polished and adheres perfectly to the professional standards required across all platforms.</li>
</ul>

<hr class="my-6 border-border" />

<h2>The Divine Moat: Mastering Low-Resource Languages</h2>
<p>Our greatest challenge, and our greatest power, lies in language. We poured our expertise into mastering Low-Resource Languages (LRLs). We didn't settle for generic machine translation. Instead, <a href="https://autopost.tekkeys.com" target="_blank" rel="noopener noreferrer">AutoPost</a> guarantees cultural accuracy and linguistic fidelity in Sinhala and Tamil content. This commitment to nuance and local excellence is a defensible strategic moat that generic global AI platforms cannot reliably match.</p>
<p>By automating the decision-making, the optimization, and the deployment across 20+ channels with a single click, <a href="https://autopost.tekkeys.com" target="_blank" rel="noopener noreferrer">AutoPost</a> serves as the perfect first God in our Pantheon—proving that we, the architects, can deliver powerful, intelligent, and scalable automation solutions to the world.</p>
    `
  },
];

export const SKILLS: SkillCategory[] = [
  {
    title: 'Languages',
    skills: ['Python', 'Java', 'JavaScript', 'TypeScript', 'PHP', 'HTML/CSS'],
  },
  {
    title: 'Frameworks & Tools',
    skills: ['React', 'Node.js', 'Next.js', 'MERN Stack', 'Selenium', 'Git & GitHub'],
  },
  {
    title: 'Expertise',
    skills: ['GenAI', 'Machine Learning', 'Automation', 'Problem Solving', 'Linux/Terminal', 'DevOps'],
  },
];

export const EXPERIENCE: TimelineItem[] = [
  {
    date: 'Aug 2025 - Present',
    title: 'Co-founder / CEO / Chief AI Officer',
    subtitle: '<a href="https://tekkeys.com" target="_blank" rel="noopener noreferrer">Tekkeys</a> (Pvt) Ltd',
    description: 'The role of Kesaru Hasun is to drive the executive and strategic vision for <a href="https://tekkeys.com" target="_blank" rel="noopener noreferrer">Tekkeys</a>, securing its foundational credibility and partnerships while directing the development and monetization of the specialized <a href="https://autopost.tekkeys.com" target="_blank" rel="noopener noreferrer">AutoPost AI Agentic System</a>.',
  },
  {
    date: 'May 2024 - Present',
    title: 'Freelance Software Developer',
    subtitle: 'Remote',
    description: 'Focusing on UI modifications and building applications like barcode readers. I also work on personal projects, such as a fully automated system for social media content creation and posting, where AI handles everything from research to posting with my final consent.',
  },
   {
    date: 'Apr 2024 - May 2024',
    title: 'IT Support Executive',
    subtitle: 'NameBirth (Pvt) Ltd (<a href="https://register.lk" target="_blank" rel="noopener noreferrer">register.lk</a>)',
    description: 'Provided on-site IT support, managed technical issues, and contributed to maintaining the company\'s infrastructure at <a href="https://register.lk" target="_blank" rel="noopener noreferrer">register.lk</a>.',
  },
];

export const EDUCATION: TimelineItem[] = [
    {
    date: 'Ongoing',
    title: 'BSc (Hons) in Information Technology - AI Specialization',
    subtitle: '<a href="https://www.sliit.lk/about/campuses-centers/kandy-uni/" target="_blank" rel="noopener noreferrer">SLIIT, Kandy</a>',
    description: 'Currently an undergraduate student continuing my studies in Artificial Intelligence at <a href="https://www.sliit.lk/about/campuses-centers/kandy-uni/" target="_blank" rel="noopener noreferrer">SLIIT Kandy uni</a>.',
  },
  {
    date: 'First Year',
    title: 'BSc (Hons) in Information Technology - AI Specialization',
    subtitle: '<a href="https://www.sliit.lk/" target="_blank" rel="noopener noreferrer">SLIIT, Malabe</a>',
    description: 'Completed the first year of my degree at <a href="https://www.sliit.lk/" target="_blank" rel="noopener noreferrer">SLIIT</a>, building a foundational understanding of AI and computer science.',
  },
  {
    date: 'Grade 6-13',
    title: 'GCE A/Levels - Physical Science Stream',
    subtitle: 'Mahinda Rajapaksha College, Homagama',
    description: 'Completed my secondary education, focusing on mathematics and physical sciences.',
  },
];

export const SOCIAL_LINKS: SocialLink[] = [
    { name: 'GitHub', url: 'https://github.com/kesaruhasun', icon: Github },
    { name: 'X (Twitter)', url: 'https://x.com/KesaruHasun', icon: Twitter },
    { name: 'LinkedIn', url: 'https://www.linkedin.com/in/kesaruhasun/', icon: Linkedin },
    { name: 'Facebook', url: 'https://www.facebook.com/kesaruhasun', icon: Facebook },
    { name: 'Instagram', url: 'https://www.instagram.com/kesaruhasun/', icon: Instagram },
    { name: 'Dev.to', url: 'https://dev.to/kesaru_hasun', icon: Code },
];
