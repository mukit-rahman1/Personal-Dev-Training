'use client';
import {useState} from "react";
import BottomRow from "@/components/BottomRow";
import WrontPopUp from "@/components/WrontPopUp";
import RightPopUp from "@/components/RightPopUp";
import { useRouter } from "next/navigation";

/*
get random question
show question
*/

export default function FrontendQ() {
    const [question, setQuestion] = useState(null);
    const [showAnswer, setShowAnswer] = useState(false);
    const [showWrongPop, setShowWrongPop] = useState(false);
    const [showRightPop, setShowRightPop] = useState(false);
    const [showGetButton, setShowGetButton] = useState(true);
    const [correctCount, setCorrectCount] = useState(0);
    const [wrongCount, setWrongCount] = useState(0);
    const router = useRouter();

    const getRandomQuestion = async () => {
        const res = await fetch('/api/randomFrontendQ');
        const data = await res.json();
        setShowGetButton(false);
        setQuestion(data);
    }

    const handleWrongPopUp = () => {
        setWrongCount(wrongCount + 1);
        setShowWrongPop(true);

    }

    const handleClosePopUp = () => {
        setShowWrongPop(false);
    }
    
    const handleRightPopUp = () => {
        setCorrectCount(correctCount + 1);
        setShowRightPop(true);
    }

    const handleClose = () => {
        setShowRightPop(false);
        setShowWrongPop(false);
    }
    
    const handleHome = () => {
        setShowRightPop(false);
        setShowWrongPop(false);
        router.push('/');
    }

    const handleNext = () => {
        setShowRightPop(false);
        setShowWrongPop(false);
        setShowAnswer(false);
        getRandomQuestion();
    }

    const handleSkip = () => {
        setShowAnswer(false);
        getRandomQuestion();
    }

    return(<>
        <div className="p-6">
            <p className="text-center font-extrabold text-xl">Correct: {correctCount}</p>
            <p className="text-center font-extrabold text-xl">Wrong: {wrongCount}</p>
            {showGetButton && <button className="getButton" onClick={getRandomQuestion}>Get Random Question</button>}
            {question && (
                <div className="QnA container w-4/5 border-3 border-black rounded-3xl p-4 top-5/12 left-1/2 -translate-x-1/2 -translate-y-1/2 absolute">
                    <h2 className="text-4xl Q m-10">{question.question}</h2>


                    <p className="text-center font-extrabold text-xl mt-20 m-10" onClick={() => setShowAnswer(!showAnswer)}>{showAnswer ? question.answer : 'Show Answer'}</p>
                </div>
            )}
        </div>
        <BottomRow handleWrong={handleWrongPopUp} handleRight={handleRightPopUp} handleSkip={handleSkip} />

        {showWrongPop &&
            <WrontPopUp key={Date.now()} handleClose={handleClosePopUp} handleHome={handleHome} handleNext={handleNext} wrongCount={wrongCount} correctCount={correctCount}/>
        }
        {showRightPop &&
            <RightPopUp key={Date.now()} handleClose={handleClose} handleHome={handleHome} handleNext={handleNext} wrongCount={wrongCount} correctCount={correctCount}/>
        }

    </>)
}