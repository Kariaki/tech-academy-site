"use client";

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Link from 'next/link';
import { ArrowRight, RotateCw } from 'lucide-react';

const quizQuestions = [
  {
    question: "What excites you most?",
    answers: [
      { text: "Solving problems & building things", value: "development" },
      { text: "Finding bugs & improving software", value: "testing" },
      { text: "Designing how things look and feel", value: "design" },
    ],
  },
  {
    question: "Are you more technical or creative?",
    answers: [
      { text: "Technical", value: "development" },
      { text: "Creative", value: "design" },
      { text: "A bit of both", value: "testing" },
    ],
  },
  {
    question: "What do you prefer?",
    answers: [
      { text: "Building apps or websites", value: "development" },
      { text: "Testing and improving existing systems", value: "testing" },
      { text: "Creating user-friendly designs", value: "design" },
    ],
  },
  {
    question: "Are you more interested in:",
    answers: [
      { text: "A job", value: "development" },
      { text: "Freelancing", value: "design" },
      { text: "Both", value: "testing" },
    ],
  },
  {
    question: "How much tech experience do you have?",
    answers: [
      { text: "None", value: "testing" },
      { text: "A little", value: "design" },
      { text: "I'm already learning", value: "development" },
    ],
  },
];

const results = {
  development: {
    title: "Software Development (Coding)",
    description: "You like building and problem-solving — coding is your path. Start your journey as a developer with us.",
    cta: "Explore Software Development Courses",
    link: "/courses/swe",
  },
  testing: {
    title: "Software Testing & QA",
    description: "You enjoy problem-solving and attention to detail. Software Testing is a great way to break into tech with no coding experience required.",
    cta: "Explore Software Testing Courses",
    link: "/courses/software-testing",
  },
  design: {
    title: "UI/UX Design",
    description: "Your creativity and eye for design make UI/UX Design a perfect fit. Help build beautiful, user-friendly products.",
    cta: "Explore UI/UX Design Courses",
    link: "/courses/ux-design",
  },
};

export function TechPathQuiz() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [showResult, setShowResult] = useState(false);

  const handleAnswer = (answer: string) => {
    setAnswers([...answers, answer]);
    if (currentQuestion < quizQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setShowResult(true);
    }
  };

  const getResult = () => {
    const counts: { [key: string]: number } = {
      development: 0,
      testing: 0,
      design: 0,
    };
    answers.forEach(answer => {
      counts[answer]++;
    });
    const result = Object.keys(counts).reduce((a, b) => counts[a] > counts[b] ? a : b);
    return results[result as keyof typeof results];
  };
  
  const restartQuiz = () => {
    setCurrentQuestion(0);
    setAnswers([]);
    setShowResult(false);
  };

  return (
    <Card className="w-full max-w-2xl mx-auto shadow-2xl">
      <CardHeader>
        <CardTitle className="text-center text-2xl md:text-3xl font-headline">
          {showResult ? "Your Recommended Path" : "Find Your Tech Path"}
        </CardTitle>
      </CardHeader>
      <CardContent>
        {showResult ? (
          <div className="text-center">
            <h3 className="text-xl font-semibold mb-2">{getResult().title}</h3>
            <p className="text-foreground/80 mb-6">{getResult().description}</p>
            <Button asChild size="lg" className="h-14 px-8 transform transition-transform duration-300 hover:scale-105">
              <Link href={getResult().link}>
                {getResult().cta} <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button variant="outline" onClick={restartQuiz} className="mt-4 ml-4">
              <RotateCw className="mr-2 h-4 w-4" /> Retake Quiz
            </Button>
          </div>
        ) : (
          <div>
            <div className="text-center mb-4 text-sm text-muted-foreground">
              Question {currentQuestion + 1} of {quizQuestions.length}
            </div>
            <h3 className="text-lg font-semibold text-center mb-6">{quizQuestions[currentQuestion].question}</h3>
            <div className="grid grid-cols-1 gap-4">
              {quizQuestions[currentQuestion].answers.map(answer => (
                <Button key={answer.value} variant="outline" size="lg" className="h-auto py-4" onClick={() => handleAnswer(answer.value)}>
                  {answer.text}
                </Button>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
