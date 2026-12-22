/**
 * QUOTIVE — Curated Quote Collection
 *
 * 64 unique quotes evenly organized across 8 editorial categories:
 * Motivation, Life, Success, Wisdom, Happiness, Education, Creativity, Leadership.
 * Every quote includes: id, text, author, category.
 */

const QUOTIVE_CATEGORIES = [
  {
    id: "Motivation",
    name: "Motivation",
    bg: "#FF593D",
    ink: "#20211F",
    tag: "01",
    desc: "Spark momentum when it matters."
  },
  {
    id: "Life",
    name: "Life",
    bg: "#B7D6CA",
    ink: "#20211F",
    tag: "02",
    desc: "Observations on living fully."
  },
  {
    id: "Success",
    name: "Success",
    bg: "#E3BD53",
    ink: "#20211F",
    tag: "03",
    desc: "Craft, persistence & ambition."
  },
  {
    id: "Wisdom",
    name: "Wisdom",
    bg: "#8175B8",
    ink: "#F3EFE6",
    tag: "04",
    desc: "Timeless clarity & depth."
  },
  {
    id: "Happiness",
    name: "Happiness",
    bg: "#F6E2A1",
    ink: "#20211F",
    tag: "05",
    desc: "Quiet joy & gratitude."
  },
  {
    id: "Education",
    name: "Education",
    bg: "#D5E5DE",
    ink: "#20211F",
    tag: "06",
    desc: "Curiosity that never stops."
  },
  {
    id: "Creativity",
    name: "Creativity",
    bg: "#20211F",
    ink: "#F3EFE6",
    tag: "07",
    desc: "Ideas, art & bold making."
  },
  {
    id: "Leadership",
    name: "Leadership",
    bg: "#B5ACD8",
    ink: "#20211F",
    tag: "08",
    desc: "Guiding others with integrity."
  }
];

const QUOTES = [
  // Motivation (8)
  {
    id: 1,
    text: "It does not matter how slowly you go as long as you do not stop.",
    author: "Confucius",
    category: "Motivation"
  },
  {
    id: 2,
    text: "Do what you can, with what you have, where you are.",
    author: "Theodore Roosevelt",
    category: "Motivation"
  },
  {
    id: 3,
    text: "The future depends on what you do today.",
    author: "Mahatma Gandhi",
    category: "Motivation"
  },
  {
    id: 4,
    text: "Act as if what you do makes a difference. It does.",
    author: "William James",
    category: "Motivation"
  },
  {
    id: 5,
    text: "Everything you've ever wanted is on the other side of fear.",
    author: "George Addair",
    category: "Motivation"
  },
  {
    id: 6,
    text: "Hardships often prepare ordinary people for an extraordinary destiny.",
    author: "C.S. Lewis",
    category: "Motivation"
  },
  {
    id: 7,
    text: "We must accept finite disappointment, but never lose infinite hope.",
    author: "Martin Luther King Jr.",
    category: "Motivation"
  },
  {
    id: 8,
    text: "Fall seven times, stand up eight.",
    author: "Japanese Proverb",
    category: "Motivation"
  },

  // Life (8)
  {
    id: 9,
    text: "In the end, it's not the years in your life that count. It's the life in your years.",
    author: "Abraham Lincoln",
    category: "Life"
  },
  {
    id: 10,
    text: "Life is what happens when you're busy making other plans.",
    author: "John Lennon",
    category: "Life"
  },
  {
    id: 11,
    text: "To live is the rarest thing in the world. Most people exist, that is all.",
    author: "Oscar Wilde",
    category: "Life"
  },
  {
    id: 12,
    text: "Not how long, but how well you have lived is the main thing.",
    author: "Seneca",
    category: "Life"
  },
  {
    id: 13,
    text: "Life is ten percent what happens to you and ninety percent how you respond to it.",
    author: "Charles R. Swindoll",
    category: "Life"
  },
  {
    id: 14,
    text: "May you live all the days of your life.",
    author: "Jonathan Swift",
    category: "Life"
  },
  {
    id: 15,
    text: "Turn your wounds into wisdom.",
    author: "Oprah Winfrey",
    category: "Life"
  },
  {
    id: 16,
    text: "Life is really simple, but we insist on making it complicated.",
    author: "Confucius",
    category: "Life"
  },

  // Success (8)
  {
    id: 17,
    text: "Success is not final, failure is not fatal: it is the courage to continue that counts.",
    author: "Winston Churchill",
    category: "Success"
  },
  {
    id: 18,
    text: "Opportunities don't happen, you create them.",
    author: "Chris Grosser",
    category: "Success"
  },
  {
    id: 19,
    text: "Success usually comes to those who are too busy to be looking for it.",
    author: "Henry David Thoreau",
    category: "Success"
  },
  {
    id: 20,
    text: "Don't be afraid to give up the good to go for the great.",
    author: "John D. Rockefeller",
    category: "Success"
  },
  {
    id: 21,
    text: "Action is the foundational key to all success.",
    author: "Pablo Picasso",
    category: "Success"
  },
  {
    id: 22,
    text: "Try not to become a man of success. Rather become a man of value.",
    author: "Albert Einstein",
    category: "Success"
  },
  {
    id: 23,
    text: "The secret of getting ahead is getting started.",
    author: "Mark Twain",
    category: "Success"
  },
  {
    id: 24,
    text: "Success is liking yourself, liking what you do, and liking how you do it.",
    author: "Maya Angelou",
    category: "Success"
  },

  // Wisdom (8)
  {
    id: 25,
    text: "The only true wisdom is in knowing you know nothing.",
    author: "Socrates",
    category: "Wisdom"
  },
  {
    id: 26,
    text: "Knowing yourself is the beginning of all wisdom.",
    author: "Aristotle",
    category: "Wisdom"
  },
  {
    id: 27,
    text: "The journey of a thousand miles begins with one step.",
    author: "Lao Tzu",
    category: "Wisdom"
  },
  {
    id: 28,
    text: "We suffer more often in imagination than in reality.",
    author: "Seneca",
    category: "Wisdom"
  },
  {
    id: 29,
    text: "The invariable mark of wisdom is to see the miraculous in the common.",
    author: "Ralph Waldo Emerson",
    category: "Wisdom"
  },
  {
    id: 30,
    text: "Waste no more time arguing about what a good man should be. Be one.",
    author: "Marcus Aurelius",
    category: "Wisdom"
  },
  {
    id: 31,
    text: "No man is free who is not master of himself.",
    author: "Epictetus",
    category: "Wisdom"
  },
  {
    id: 32,
    text: "Silence is a true friend who never betrays.",
    author: "Confucius",
    category: "Wisdom"
  },

  // Happiness (8)
  {
    id: 33,
    text: "Happiness is not something ready made. It comes from your own actions.",
    author: "Dalai Lama",
    category: "Happiness"
  },
  {
    id: 34,
    text: "For every minute you are angry you lose sixty seconds of happiness.",
    author: "Ralph Waldo Emerson",
    category: "Happiness"
  },
  {
    id: 35,
    text: "Very little is needed to make a happy life; it is all within yourself, in your way of thinking.",
    author: "Marcus Aurelius",
    category: "Happiness"
  },
  {
    id: 36,
    text: "Joy is the simplest form of gratitude.",
    author: "Karl Barth",
    category: "Happiness"
  },
  {
    id: 37,
    text: "Happiness depends upon ourselves.",
    author: "Aristotle",
    category: "Happiness"
  },
  {
    id: 38,
    text: "The most important thing is to enjoy your life—to be happy—it's all that matters.",
    author: "Audrey Hepburn",
    category: "Happiness"
  },
  {
    id: 39,
    text: "Keep your face always toward the sunshine—and shadows will fall behind you.",
    author: "Walt Whitman",
    category: "Happiness"
  },
  {
    id: 40,
    text: "Be happy for this moment. This moment is your life.",
    author: "Omar Khayyam",
    category: "Happiness"
  },

  // Education (8)
  {
    id: 41,
    text: "Education is the most powerful weapon which you can use to change the world.",
    author: "Nelson Mandela",
    category: "Education"
  },
  {
    id: 42,
    text: "Live as if you were to die tomorrow. Learn as if you were to live forever.",
    author: "Mahatma Gandhi",
    category: "Education"
  },
  {
    id: 43,
    text: "The beautiful thing about learning is that no one can take it away from you.",
    author: "B.B. King",
    category: "Education"
  },
  {
    id: 44,
    text: "Tell me and I forget, teach me and I may remember, involve me and I learn.",
    author: "Benjamin Franklin",
    category: "Education"
  },
  {
    id: 45,
    text: "Education is not the filling of a pail, but the lighting of a fire.",
    author: "William Butler Yeats",
    category: "Education"
  },
  {
    id: 46,
    text: "The roots of education are bitter, but the fruit is sweet.",
    author: "Aristotle",
    category: "Education"
  },
  {
    id: 47,
    text: "The capacity to learn is a gift; the ability to learn is a skill; the willingness to learn is a choice.",
    author: "Brian Herbert",
    category: "Education"
  },
  {
    id: 48,
    text: "Anyone who stops learning is old, whether at twenty or eighty.",
    author: "Henry Ford",
    category: "Education"
  },

  // Creativity (8)
  {
    id: 49,
    text: "Creativity is intelligence having fun.",
    author: "Albert Einstein",
    category: "Creativity"
  },
  {
    id: 50,
    text: "You can't use up creativity. The more you use, the more you have.",
    author: "Maya Angelou",
    category: "Creativity"
  },
  {
    id: 51,
    text: "Inspiration exists, but it has to find you working.",
    author: "Pablo Picasso",
    category: "Creativity"
  },
  {
    id: 52,
    text: "Every artist was first an amateur.",
    author: "Ralph Waldo Emerson",
    category: "Creativity"
  },
  {
    id: 53,
    text: "Simplicity is about subtracting the obvious and adding the meaningful.",
    author: "John Maeda",
    category: "Creativity"
  },
  {
    id: 54,
    text: "Design is thinking made visual.",
    author: "Saul Bass",
    category: "Creativity"
  },
  {
    id: 55,
    text: "The desire to create is one of the deepest yearnings of the human soul.",
    author: "Dieter F. Uchtdorf",
    category: "Creativity"
  },
  {
    id: 56,
    text: "Have no fear of perfection—you'll never reach it.",
    author: "Salvador Dalí",
    category: "Creativity"
  },

  // Leadership (8)
  {
    id: 57,
    text: "A leader is one who knows the way, goes the way, and shows the way.",
    author: "John C. Maxwell",
    category: "Leadership"
  },
  {
    id: 58,
    text: "To handle yourself, use your head; to handle others, use your heart.",
    author: "Eleanor Roosevelt",
    category: "Leadership"
  },
  {
    id: 59,
    text: "Before you are a leader, success is all about growing yourself. When you become a leader, success is all about growing others.",
    author: "Jack Welch",
    category: "Leadership"
  },
  {
    id: 60,
    text: "The function of leadership is to produce more leaders, not more followers.",
    author: "Ralph Nader",
    category: "Leadership"
  },
  {
    id: 61,
    text: "Example is not the main thing in influencing others. It is the only thing.",
    author: "Albert Schweitzer",
    category: "Leadership"
  },
  {
    id: 62,
    text: "If your actions inspire others to dream more, learn more, do more and become more, you are a leader.",
    author: "John Quincy Adams",
    category: "Leadership"
  },
  {
    id: 63,
    text: "He who cannot be a good follower cannot be a good leader.",
    author: "Aristotle",
    category: "Leadership"
  },
  {
    id: 64,
    text: "Courage is what it takes to stand up and speak; courage is also what it takes to sit down and listen.",
    author: "Winston Churchill",
    category: "Leadership"
  }
];
