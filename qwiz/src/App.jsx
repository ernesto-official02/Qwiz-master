import React, { useState } from 'react';
import { User, Mail, GraduationCap, CheckCircle, XCircle, Code, ChevronRight, ChevronLeft, Award } from 'lucide-react';

const questions = [
  // INTRO & SETUP (1-5)
  {
    id: 1,
    category: "Intro",
    question: "Who created the Python programming language in 1991?",
    options: ["James Gosling", "Guido van Rossum", "Dennis Ritchie", "Bjarne Stroustrup"],
    answer: 1
  },
  {
    id: 2,
    category: "Setup",
    question: "Which of the following is the correct command to check the Python version in your terminal?",
    options: ["python --v", "python --version", "py -check", "version --python"],
    answer: 1
  },
  {
    id: 3,
    category: "Syntax",
    question: "What is the correct file extension for Python files?",
    options: [".pt", ".pyth", ".py", ".pyt"],
    answer: 2
  },
  {
    id: 4,
    category: "Syntax",
    question: "How do you insert a single-line comment in Python code?",
    options: ["// comment", "/* comment */", "# comment", "<!-- comment -->"],
    answer: 2
  },
  {
    id: 5,
    category: "Syntax",
    question: "Which function is used to output data to the console?",
    options: ["display()", "write()", "output()", "print()"],
    answer: 3
  },
  // DATA TYPES (6-12)
  {
    id: 6,
    category: "Data Types",
    question: "What will be the output of the following code snippet?",
    code: 'x = 10\ny = "5"\nprint(x + int(y))',
    options: ["105", "15", "Error", "10.5"],
    answer: 1
  },
  {
    id: 7,
    category: "Data Types",
    question: "What is the data type of the variable 'z'?",
    code: 'z = 5.0',
    options: ["int", "double", "float", "decimal"],
    answer: 2
  },
  {
    id: 8,
    category: "Data Types",
    question: "Which of these is a boolean value in Python?",
    options: ["true", "False", "0", '"True"'],
    answer: 1
  },
  {
    id: 9,
    category: "Syntax",
    question: "Which of the following is a valid variable name?",
    options: ["2myvar", "my-var", "my_var", "my var"],
    answer: 2
  },
  {
    id: 10,
    category: "Data Types",
    question: "What is the result of type(10)?",
    options: ["<class 'float'>", "<class 'integer'>", "<class 'int'>", "<class 'number'>"],
    answer: 2
  },
  {
    id: 11,
    category: "Data Types",
    question: "How do you create a variable with the numeric value 5?",
    options: ["x = int(5)", "x = 5", "Both A and B", "x : 5"],
    answer: 2
  },
  {
    id: 12,
    category: "Data Types",
    question: "What does the input() function always return?",
    options: ["Integer", "Float", "String", "Boolean"],
    answer: 2
  },
  // OPERATORS (13-20)
  {
    id: 13,
    category: "Operators",
    question: "What is the result of 10 // 3 in Python?",
    options: ["3.333", "3", "3.0", "1"],
    answer: 1
  },
  {
    id: 14,
    category: "Operators",
    question: "Which operator is used for exponentiation (power)?",
    options: ["^", "**", "//", "exp"],
    answer: 1
  },
  {
    id: 15,
    category: "Operators",
    question: "What will be the output of this expression?",
    code: 'print(10 % 3)',
    options: ["3", "1", "0.33", "Error"],
    answer: 1
  },
  {
    id: 16,
    category: "Operators",
    question: "Which operator checks if two values are equal?",
    options: ["=", "is", "==", "equals"],
    answer: 2
  },
  {
    id: 17,
    category: "Operators",
    question: "What is the result of the following logical operation?",
    code: 'print(True and False or True)',
    options: ["True", "False", "None", "Error"],
    answer: 0
  },
  {
    id: 18,
    category: "Operators",
    question: "Which of these is a membership operator?",
    options: ["is", "in", "==", "and"],
    answer: 1
  },
  {
    id: 19,
    category: "Operators",
    question: "What is the output of x after this operation?",
    code: 'x = 5\nx += 3',
    options: ["3", "5", "8", "53"],
    answer: 2
  },
  {
    id: 20,
    category: "Operators",
    question: "What is the result of 5 & 1 (Bitwise AND)?",
    options: ["0", "1", "4", "5"],
    answer: 1
  },
  // CONTROL FLOW (21-30)
  {
    id: 21,
    category: "Control Flow",
    question: "Which keyword is used to start a conditional statement?",
    options: ["when", "if", "check", "case"],
    answer: 1
  },
  {
    id: 22,
    category: "Control Flow",
    question: "How do you write 'else if' in Python?",
    options: ["elseif", "elsif", "elif", "else if"],
    answer: 2
  },
  {
    id: 23,
    category: "Control Flow",
    question: "What is the output of this loop?",
    code: 'for i in range(3):\n    print(i, end=" ")',
    options: ["1 2 3", "0 1 2", "0 1 2 3", "3 3 3"],
    answer: 1
  },
  {
    id: 24,
    category: "Control Flow",
    question: "Which statement is used to stop a loop immediately?",
    options: ["stop", "exit", "break", "continue"],
    answer: 2
  },
  {
    id: 25,
    category: "Control Flow",
    question: "Which statement skips the current iteration of a loop?",
    options: ["skip", "pass", "next", "continue"],
    answer: 3
  },
  {
    id: 26,
    category: "Control Flow",
    question: "What will this code print?",
    code: 'i = 0\nwhile i < 2:\n    print(i)\n    i += 1',
    options: ["0 then 1", "0 then 1 then 2", "1 then 2", "Infinite loop"],
    answer: 0
  },
  {
    id: 27,
    category: "Control Flow",
    question: "What does the 'pass' statement do?",
    options: ["Exits the program", "Skips the loop", "Does nothing (placeholder)", "Returns a value"],
    answer: 2
  },
  {
    id: 28,
    category: "Control Flow",
    question: "What is the output of the nested loop?",
    code: 'for i in range(2):\n    for j in range(2):\n        if i == j:\n            print(1, end="")',
    options: ["11", "1", "111", "00"],
    answer: 0
  },
  {
    id: 29,
    category: "Control Flow",
    question: "Which of the following is required to define a block of code in Python?",
    options: ["Curly braces {}", "Parentheses ()", "Indentation", "Semicolons ;"],
    answer: 2
  },
  {
    id: 30,
    category: "Control Flow",
    question: "What will be the output?",
    code: 'x = 10\nif x > 5:\n    if x > 15:\n        print("A")\n    else:\n        print("B")',
    options: ["A", "B", "A and B", "No output"],
    answer: 1
  }
];

export default function App() {
  const [step, setStep] = useState('user-info'); // user-info, quiz, result
  const [userInfo, setUserInfo] = useState({ name: '', email: '', class: '' });
  const [userAnswers, setUserAnswers] = useState({});
  const [currentQuestion, setCurrentQuestion] = useState(0);

  const handleUserInfoChange = (e) => {
    setUserInfo({ ...userInfo, [e.target.name]: e.target.value });
  };

  const startQuiz = (e) => {
    e.preventDefault();
    if (userInfo.name && userInfo.email && userInfo.class) {
      setStep('quiz');
    }
  };

  const selectAnswer = (questionId, optionIndex) => {
    setUserAnswers({ ...userAnswers, [questionId]: optionIndex });
  };

  const nextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setStep('result');
    }
  };

  const prevQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const calculateScore = () => {
    let score = 0;
    questions.forEach((q) => {
      if (userAnswers[q.id] === q.answer) {
        score++;
      }
    });
    return score;
  };

  if (step === 'user-info') {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white rounded-2xl shadow-xl overflow-hidden border border-slate-200">
          <div className="bg-blue-600 p-8 text-center">
            <div className="inline-flex items-center justify-center p-3 bg-blue-500 rounded-xl mb-4">
              <Code className="text-white w-8 h-8" />
            </div>
            <h1 className="text-2xl font-bold text-white">Python Basics MCQ</h1>
            <p className="text-blue-100 mt-2">Enter your details to start the 30-question assessment</p>
          </div>
          <form onSubmit={startQuiz} className="p-8 space-y-6">
            <div className="space-y-4">
              <div className="relative">
                <User className="absolute left-3 top-3.5 text-slate-400 w-5 h-5" />
                <input
                  required
                  name="name"
                  placeholder="Full Name"
                  className="w-full pl-11 pr-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
                  value={userInfo.name}
                  onChange={handleUserInfoChange}
                />
              </div>
              <div className="relative">
                <Mail className="absolute left-3 top-3.5 text-slate-400 w-5 h-5" />
                <input
                  required
                  type="email"
                  name="email"
                  placeholder="Email Address"
                  className="w-full pl-11 pr-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
                  value={userInfo.email}
                  onChange={handleUserInfoChange}
                />
              </div>
              <div className="relative">
                <GraduationCap className="absolute left-3 top-3.5 text-slate-400 w-5 h-5" />
                <input
                  required
                  name="class"
                  placeholder="Class/Batch"
                  className="w-full pl-11 pr-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
                  value={userInfo.class}
                  onChange={handleUserInfoChange}
                />
              </div>
            </div>
            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg transition-colors flex items-center justify-center gap-2"
            >
              Start Assessment <ChevronRight className="w-5 h-5" />
            </button>
          </form>
        </div>
      </div>
    );
  }

  if (step === 'quiz') {
    const q = questions[currentQuestion];
    const progress = ((currentQuestion + 1) / questions.length) * 100;

    return (
      <div className="min-h-screen bg-slate-50 p-4 md:p-8">
        <div className="max-w-3xl mx-auto">
          {/* Header Info */}
          <div className="flex justify-between items-center mb-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold">
                {currentQuestion + 1}
              </div>
              <div>
                <h2 className="font-bold text-slate-800">Question {currentQuestion + 1} of {questions.length}</h2>
                <span className="text-xs uppercase tracking-wider font-bold text-blue-600">{q.category}</span>
              </div>
            </div>
            <div className="text-right hidden sm:block">
              <p className="text-sm font-medium text-slate-500">{userInfo.name} • {userInfo.class}</p>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="w-full bg-slate-200 h-2 rounded-full mb-8 overflow-hidden">
            <div 
              className="bg-blue-600 h-full transition-all duration-300" 
              style={{ width: `${progress}%` }}
            ></div>
          </div>

          {/* Question Card */}
          <div className="bg-white rounded-2xl shadow-md border border-slate-200 p-6 md:p-10 mb-6">
            <h3 className="text-xl md:text-2xl font-semibold text-slate-900 mb-6">{q.question}</h3>
            
            {q.code && (
              <div className="bg-slate-900 rounded-xl p-6 mb-8 overflow-x-auto border-l-4 border-blue-500">
                <pre className="text-blue-100 font-mono text-sm leading-relaxed">
                  {q.code}
                </pre>
              </div>
            )}

            <div className="grid grid-cols-1 gap-4">
              {q.options.map((option, idx) => (
                <button
                  key={idx}
                  onClick={() => selectAnswer(q.id, idx)}
                  className={`flex items-center justify-between p-5 rounded-xl border-2 transition-all text-left group
                    ${userAnswers[q.id] === idx 
                      ? 'border-blue-600 bg-blue-50 text-blue-700 shadow-sm' 
                      : 'border-slate-100 bg-slate-50 hover:border-slate-300 text-slate-600'}`}
                >
                  <span className="font-medium text-lg">{option}</span>
                  <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors
                    ${userAnswers[q.id] === idx ? 'bg-blue-600 border-blue-600' : 'border-slate-300'}`}>
                    {userAnswers[q.id] === idx && <div className="w-2.5 h-2.5 bg-white rounded-full" />}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div className="flex justify-between items-center">
            <button
              disabled={currentQuestion === 0}
              onClick={prevQuestion}
              className="px-6 py-3 rounded-xl border border-slate-300 font-bold text-slate-600 hover:bg-white disabled:opacity-30 disabled:cursor-not-allowed flex items-center gap-2"
            >
              <ChevronLeft className="w-5 h-5" /> Previous
            </button>
            <button
              onClick={nextQuestion}
              disabled={userAnswers[q.id] === undefined}
              className={`px-8 py-3 rounded-xl font-bold text-white flex items-center gap-2 transition-all
                ${userAnswers[q.id] === undefined ? 'bg-slate-300 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700 shadow-lg shadow-blue-200'}`}
            >
              {currentQuestion === questions.length - 1 ? 'Finish' : 'Next Question'} <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (step === 'result') {
    const score = calculateScore();
    const percentage = Math.round((score / questions.length) * 100);
    
    return (
      <div className="min-h-screen bg-slate-50 p-4 md:p-8 flex items-center justify-center">
        <div className="max-w-2xl w-full bg-white rounded-3xl shadow-2xl overflow-hidden border border-slate-200">
          <div className="bg-blue-600 p-10 text-center text-white">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-blue-500 rounded-full mb-6">
              <Award className="w-10 h-10" />
            </div>
            <h1 className="text-3xl font-bold mb-2">Assessment Complete!</h1>
            <p className="text-blue-100 text-lg">Great effort, {userInfo.name}</p>
          </div>
          
          <div className="p-10">
            <div className="grid grid-cols-2 gap-8 mb-10">
              <div className="bg-slate-50 p-6 rounded-2xl text-center border border-slate-100">
                <span className="text-slate-500 text-sm font-bold uppercase tracking-widest block mb-2">Final Score</span>
                <span className="text-5xl font-black text-slate-900">{score}<span className="text-2xl text-slate-400 font-normal">/{questions.length}</span></span>
              </div>
              <div className="bg-slate-50 p-6 rounded-2xl text-center border border-slate-100">
                <span className="text-slate-500 text-sm font-bold uppercase tracking-widest block mb-2">Accuracy</span>
                <span className="text-5xl font-black text-blue-600">{percentage}%</span>
              </div>
            </div>

            <div className="space-y-4 mb-10">
              <h3 className="font-bold text-slate-800 border-b pb-2">Student Records</h3>
              <div className="flex justify-between py-2">
                <span className="text-slate-500">Full Name:</span>
                <span className="font-semibold text-slate-900">{userInfo.name}</span>
              </div>
              <div className="flex justify-between py-2">
                <span className="text-slate-500">Email:</span>
                <span className="font-semibold text-slate-900">{userInfo.email}</span>
              </div>
              <div className="flex justify-between py-2">
                <span className="text-slate-500">Class:</span>
                <span className="font-semibold text-slate-900">{userInfo.class}</span>
              </div>
            </div>

            <button
              onClick={() => window.location.reload()}
              className="w-full bg-slate-900 text-white font-bold py-4 rounded-xl hover:bg-slate-800 transition shadow-lg"
            >
              Restart Assessment
            </button>
          </div>
        </div>
      </div>
    );
  }

  return null;
}