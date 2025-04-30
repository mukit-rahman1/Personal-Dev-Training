'use client';
import {useState} from "react";
import BottomRow from "@/components/BottomRow";

/*
get random question
show question
*/

export default function FrontendQ() {
    const [question, setQuestion] = useState(null);
    const [showAnswer, setShowAnswer] = useState(false);

    const getRandomQuestion = async () => {
        const res = await fetch('/api/randomFrontendQ');
        const data = await res.json();
        setQuestion(data);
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
        <BottomRow />
    </>)
}