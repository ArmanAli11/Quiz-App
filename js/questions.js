/**
 * Quiz questions by category and difficulty.
 * Structure: QUESTIONS[category][difficulty] = array of { question, options, correctIndex }
 */
const QUESTIONS = {
  general: {
    easy: [
      { question: 'What is the capital of France?', options: ['London', 'Berlin', 'Paris', 'Madrid'], correctIndex: 2 },
      { question: 'How many continents are there?', options: ['5', '6', '7', '8'], correctIndex: 2 },
      { question: 'What color is the sky on a clear day?', options: ['Green', 'Blue', 'Red', 'Yellow'], correctIndex: 1 },
      { question: 'Which planet is known as the Red Planet?', options: ['Venus', 'Mars', 'Jupiter', 'Saturn'], correctIndex: 1 },
      { question: 'What is 2 + 2?', options: ['3', '4', '5', '6'], correctIndex: 1 },
    ],
    medium: [
      { question: 'In which year did World War II end?', options: ['1943', '1944', '1945', '1946'], correctIndex: 2 },
      { question: 'What is the largest ocean on Earth?', options: ['Atlantic', 'Indian', 'Arctic', 'Pacific'], correctIndex: 3 },
      { question: 'Who wrote "Romeo and Juliet"?', options: ['Charles Dickens', 'William Shakespeare', 'Jane Austen', 'Mark Twain'], correctIndex: 1 },
      { question: 'What is the chemical symbol for gold?', options: ['Go', 'Gd', 'Au', 'Ag'], correctIndex: 2 },
      { question: 'Which country is home to the kangaroo?', options: ['South Africa', 'India', 'Australia', 'Brazil'], correctIndex: 2 },
    ],
    hard: [
      { question: 'What is the smallest prime number?', options: ['0', '1', '2', '3'], correctIndex: 2 },
      { question: 'In which city was the first Olympics held in 1896?', options: ['Paris', 'London', 'Athens', 'Rome'], correctIndex: 2 },
      { question: 'What is the atomic number of carbon?', options: ['4', '5', '6', '7'], correctIndex: 2 },
      { question: 'Which gas do plants absorb from the air?', options: ['Oxygen', 'Nitrogen', 'Carbon dioxide', 'Hydrogen'], correctIndex: 2 },
      { question: 'Who developed the theory of relativity?', options: ['Newton', 'Einstein', 'Galileo', 'Hawking'], correctIndex: 1 },
    ],
  },
  science: {
    easy: [
      { question: 'What is H2O commonly known as?', options: ['Salt', 'Water', 'Sugar', 'Oil'], correctIndex: 1 },
      { question: 'How many legs does a spider have?', options: ['6', '8', '10', '12'], correctIndex: 1 },
      { question: 'What force keeps us on the ground?', options: ['Magnetism', 'Gravity', 'Friction', 'Wind'], correctIndex: 1 },
      { question: 'What is the largest organ of the human body?', options: ['Heart', 'Liver', 'Skin', 'Brain'], correctIndex: 2 },
      { question: 'Which planet is closest to the Sun?', options: ['Venus', 'Earth', 'Mercury', 'Mars'], correctIndex: 2 },
    ],
    medium: [
      { question: 'What is the speed of light (approximately)?', options: ['300,000 km/s', '150,000 km/s', '500,000 km/s', '100,000 km/s'], correctIndex: 0 },
      { question: 'What is the chemical formula for table salt?', options: ['NaCl', 'KCl', 'CaCl2', 'MgCl2'], correctIndex: 0 },
      { question: 'Which blood type is the universal donor?', options: ['A', 'B', 'AB', 'O negative'], correctIndex: 3 },
      { question: 'What is the main gas in the Earth\'s atmosphere?', options: ['Oxygen', 'Carbon dioxide', 'Nitrogen', 'Argon'], correctIndex: 2 },
      { question: 'What does DNA stand for?', options: ['Deoxyribonucleic Acid', 'Ribonucleic Acid', 'Dynamic Nuclear Acid', 'None of these'], correctIndex: 0 },
    ],
    hard: [
      { question: 'What is the half-life of Carbon-14 (approximately)?', options: ['5730 years', '1200 years', '10000 years', '2500 years'], correctIndex: 0 },
      { question: 'Which subatomic particle has a positive charge?', options: ['Electron', 'Neutron', 'Proton', 'Photon'], correctIndex: 2 },
      { question: 'What is the rarest blood type in humans?', options: ['A+', 'B-', 'AB-', 'O+'], correctIndex: 2 },
      { question: 'At what temperature does water boil at sea level (Celsius)?', options: ['90°C', '100°C', '110°C', '120°C'], correctIndex: 1 },
      { question: 'What is the chemical symbol for potassium?', options: ['P', 'Po', 'K', 'Pt'], correctIndex: 2 },
    ],
  },
  history: {
    easy: [
      { question: 'Who was the first President of the United States?', options: ['Thomas Jefferson', 'John Adams', 'George Washington', 'Benjamin Franklin'], correctIndex: 2 },
      { question: 'In which country did the Renaissance begin?', options: ['France', 'Germany', 'Italy', 'Spain'], correctIndex: 2 },
      { question: 'What ancient wonder was in Egypt?', options: ['Colossus', 'Pyramids', 'Lighthouse', 'Gardens'], correctIndex: 1 },
      { question: 'Which empire built the Colosseum?', options: ['Greek', 'Roman', 'Egyptian', 'Persian'], correctIndex: 1 },
      { question: 'When did Columbus reach the Americas (year)?', options: ['1492', '1500', '1480', '1510'], correctIndex: 0 },
    ],
    medium: [
      { question: 'Who was the British Prime Minister during most of WWII?', options: ['Neville Chamberlain', 'Winston Churchill', 'Clement Attlee', 'Anthony Eden'], correctIndex: 1 },
      { question: 'In which year did the Berlin Wall fall?', options: ['1987', '1989', '1991', '1985'], correctIndex: 1 },
      { question: 'Which civilization invented the concept of zero?', options: ['Romans', 'Greeks', 'Indians', 'Chinese'], correctIndex: 2 },
      { question: 'Who wrote the Declaration of Independence?', options: ['George Washington', 'Benjamin Franklin', 'Thomas Jefferson', 'John Adams'], correctIndex: 2 },
      { question: 'What was the name of the ship that brought Pilgrims to America?', options: ['Santa Maria', 'Mayflower', 'Victory', 'Endeavour'], correctIndex: 1 },
    ],
    hard: [
      { question: 'In which year did the French Revolution begin?', options: ['1789', '1776', '1799', '1804'], correctIndex: 0 },
      { question: 'Who was the last Tsar of Russia?', options: ['Alexander II', 'Nicholas I', 'Nicholas II', 'Alexander III'], correctIndex: 2 },
      { question: 'Which treaty ended World War I?', options: ['Treaty of Paris', 'Treaty of Versailles', 'Treaty of Vienna', 'Treaty of Rome'], correctIndex: 1 },
      { question: 'When did India gain independence from Britain?', options: ['1945', '1946', '1947', '1948'], correctIndex: 2 },
      { question: 'Who discovered the sea route to India in 1498?', options: ['Columbus', 'Magellan', 'Vasco da Gama', 'Cook'], correctIndex: 2 },
    ],
  },
  programming: {
    easy: [
      { question: 'What does HTML stand for?', options: ['Hyper Text Markup Language', 'High Tech Markup Language', 'Home Tool Markup Language', 'Hyperlink Markup Language'], correctIndex: 0 },
      { question: 'Which symbol is used for single-line comments in JavaScript?', options: ['//', '/*', '#', '--'], correctIndex: 0 },
      { question: 'What is used to style web pages?', options: ['HTML', 'CSS', 'JavaScript', 'Python'], correctIndex: 1 },
      { question: 'Which keyword declares a variable in JavaScript?', options: ['var', 'variable', 'declare', 'set'], correctIndex: 0 },
      { question: 'What does CSS stand for?', options: ['Computer Style Sheets', 'Cascading Style Sheets', 'Creative Style Sheets', 'Colorful Style Sheets'], correctIndex: 1 },
    ],
    medium: [
      { question: 'What is the output of: console.log(typeof [])?', options: ['array', 'object', 'undefined', 'array object'], correctIndex: 1 },
      { question: 'Which method adds an element to the end of an array in JavaScript?', options: ['push()', 'append()', 'add()', 'insert()'], correctIndex: 0 },
      { question: 'What does API stand for?', options: ['Application Program Interface', 'Advanced Programming Interface', 'Automated Program Interaction', 'Application Programming Interface'], correctIndex: 3 },
      { question: 'Which HTML tag is used for the largest heading?', options: ['<h6>', '<heading>', '<h1>', '<head>'], correctIndex: 2 },
      { question: 'What is a closure in JavaScript?', options: ['A function that closes the browser', 'A function that has access to its outer scope', 'A type of loop', 'A CSS property'], correctIndex: 1 },
    ],
    hard: [
      { question: 'What is the time complexity of binary search on a sorted array?', options: ['O(n)', 'O(log n)', 'O(n log n)', 'O(1)'], correctIndex: 1 },
      { question: 'Which HTTP method is idempotent?', options: ['POST', 'PUT', 'PATCH', 'DELETE (for same resource)'], correctIndex: 1 },
      { question: 'What does the "this" keyword refer to in a regular function (non-arrow) in strict mode when called globally?', options: ['window', 'undefined', 'global', 'null'], correctIndex: 1 },
      { question: 'Which data structure uses LIFO?', options: ['Queue', 'Stack', 'Array', 'Tree'], correctIndex: 1 },
      { question: 'What is the output of: [] + [] in JavaScript?', options: ['[]', 'undefined', '""', '[] []'], correctIndex: 2 },
    ],
  },
};
