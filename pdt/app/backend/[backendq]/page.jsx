'use client';
import { useState, useEffect } from "react";
import BottomRow from "@/components/BottomRow";
import WrontPopUp from "@/components/WrontPopUp";
import RightPopUp from "@/components/RightPopUp";
import { useRouter } from "next/navigation";
import ScoreChart from "@/components/ScoreChart";

/*
get random question
show question
*/

export default function BackendQ() {
  const [question, setQuestion] = useState(null);
  const [showAnswer, setShowAnswer] = useState(false);
  const [showWrongPop, setShowWrongPop] = useState(false);
  const [showRightPop, setShowRightPop] = useState(false);
  const [showGetButton, setShowGetButton] = useState(true);
  const [correctCount, setCorrectCount] = useState(0);
  const [wrongCount, setWrongCount] = useState(0);
  const router = useRouter();

  //load counts from LocalStorage on mount
  useEffect(() => {
    const storedCorrect = localStorage.getItem("backendCorrectCount");
    const storedWrong = localStorage.getItem("backendWrongCount");
    if (storedCorrect) setCorrectCount(parseInt(storedCorrect));
    if (storedWrong) setWrongCount(parseInt(storedWrong));
  }, []);

  const getRandomQuestion = async () => {
    const res = await fetch('/api/backendQuestions');
    const data = await res.json();
    setShowGetButton(false);
    setQuestion(data);
  };

  const handleWrongPopUp = () => {
    const newWrong = wrongCount + 1;
    setWrongCount(newWrong);
    localStorage.setItem("backendWrongCount", newWrong);
    setShowWrongPop(true);
  };

  const handleRightPopUp = () => {
    const newCorrect = correctCount + 1;
    setCorrectCount(newCorrect);
    localStorage.setItem("backendCorrectCount", newCorrect);
    setShowRightPop(true);
  };

  const handleClosePopUp = () => {
    setShowWrongPop(false);
  };

  const handleClose = () => {
    setShowRightPop(false);
    setShowWrongPop(false);
  };

  const handleHome = () => {
    setShowRightPop(false);
    setShowWrongPop(false);
    router.push('/');
  };

  const handleNext = () => {
    setShowRightPop(false);
    setShowWrongPop(false);
    setShowAnswer(false);
    getRandomQuestion();
  };

  const handleSkip = () => {
    setShowAnswer(false);
    getRandomQuestion();
  };

  //optional reset for backend quiz
  const handleResetCounts = () => {
    localStorage.removeItem("backendCorrectCount");
    localStorage.removeItem("backendWrongCount");
    setCorrectCount(0);
    setWrongCount(0);
  };

  return (
    <>
      <div className="p-6">
        <p className="text-center font-extrabold text-xl">Correct: {correctCount}</p>
        <p className="text-center font-extrabold text-xl">Wrong: {wrongCount}</p>
        <button className="resetButton mt-2" onClick={handleResetCounts}>
          Reset Counts
        </button>

        {showGetButton && (
          <button className="getButton" onClick={getRandomQuestion}>
            Get Random Question
          </button>
        )}

        {question && (
          <div className="QnA container w-4/5 border-3 border-black rounded-3xl p-4 top-5/12 left-1/2 -translate-x-1/2 -translate-y-1/2 absolute">
            <h2 className="text-4xl Q m-10">{question.question}</h2>
            <p
              className="text-center font-extrabold text-xl mt-20 m-10"
              onClick={() => setShowAnswer(!showAnswer)}
            >
              {showAnswer ? question.answer : 'Show Answer'}
            </p>
          </div>
        )}
      </div>

      <BottomRow
        handleWrong={handleWrongPopUp}
        handleRight={handleRightPopUp}
        handleSkip={handleSkip}
      />

      {showWrongPop && (
        <WrontPopUp
          key={Date.now()}
          handleClose={handleClosePopUp}
          handleHome={handleHome}
          handleNext={handleNext}
          wrongCount={wrongCount}
          correctCount={correctCount}
        />
      )}
      {showRightPop && (
        <RightPopUp
          key={Date.now()}
          handleClose={handleClose}
          handleHome={handleHome}
          handleNext={handleNext}
          wrongCount={wrongCount}
          correctCount={correctCount}
        />
      )}
    </>
  );
}
