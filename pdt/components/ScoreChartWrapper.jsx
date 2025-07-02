'use client';
import { useState, useEffect } from 'react';
import ScoreChart from './ScoreChart';

export default function ScoreChartWrapper() {
  const [frontend, setFrontend] = useState({ correct: 0, wrong: 0 });
  const [backend, setBackend] = useState({ correct: 0, wrong: 0 });
  const [dataSci, setDataSci] = useState({ correct: 0, wrong: 0 });

  useEffect(() => {
    // load once
    setFrontend({
      correct: parseInt(localStorage.getItem("frontendCorrectCount") || "0"),
      wrong: parseInt(localStorage.getItem("frontendWrongCount") || "0"),
    });
    setBackend({
      correct: parseInt(localStorage.getItem("backendCorrectCount") || "0"),
      wrong: parseInt(localStorage.getItem("backendWrongCount") || "0"),
    });
    setDataSci({
      correct: parseInt(localStorage.getItem("dataSciCorrectCount") || "0"),
      wrong: parseInt(localStorage.getItem("dataSciWrongCount") || "0"),
    });

    // update every 1s
    const interval = setInterval(() => {
      setFrontend({
        correct: parseInt(localStorage.getItem("frontendCorrectCount") || "0"),
        wrong: parseInt(localStorage.getItem("frontendWrongCount") || "0"),
      });
      setBackend({
        correct: parseInt(localStorage.getItem("backendCorrectCount") || "0"),
        wrong: parseInt(localStorage.getItem("backendWrongCount") || "0"),
      });
      setDataSci({
        correct: parseInt(localStorage.getItem("dataSciCorrectCount") || "0"),
        wrong: parseInt(localStorage.getItem("dataSciWrongCount") || "0"),
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <ScoreChart
      frontend={frontend}
      backend={backend}
      dataSci={dataSci}
    />
  );
}
