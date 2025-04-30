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
    const router = useRouter();

    const getRandomQuestion = async () => {
        const res = await fetch('/api/randomFrontendQ');
        const data = await res.json();
        setQuestion(data);
    }

    const handleWrongPopUp = () => {
        setShowWrongPop(true);
    }

    const handleClosePopUp = () => {
        setShowWrongPop(false);
    }
    
    const handleRightPopUp = () => {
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

    return(<>
        <div className="p-6">
            <button onClick={getRandomQuestion}>Get Random Question</button>
            {question && (
                <div className="mt-4">
                    <h2 className="font-bold text-lg">{question.question}</h2>


                    <p className="mt-2" onClick={() => setShowAnswer(!showAnswer)}>{showAnswer ? question.answer : 'Show Answer'}</p>
                </div>
            )}
        </div>
        <BottomRow handleWrong={handleWrongPopUp} handleRight={handleRightPopUp} />

        {showWrongPop && <WrontPopUp handleClose={handleClosePopUp} handleHome={handleClose} handleNext={handleNext}/>}
        {showRightPop && <RightPopUp handleClose={handleClose} handleHome={handleClose} handleNext={handleNext}/>}

    </>)
}