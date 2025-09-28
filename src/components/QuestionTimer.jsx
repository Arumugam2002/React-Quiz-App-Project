import { useState, useEffect } from "react";

export default function QuestionTimer({timeout, onTimeout, mode})
{

   const [remainingTime, setRemainingTime] = useState(timeout);

    // setTimeout(() => {
    //         onTimeout();
    // }, timeout);    OR

   

    useEffect(() => {
         console.log("Set Timeout function has been started");
        const setTimer = setTimeout(onTimeout, timeout);

        return () => {
            console.log("Clear Timeout function has been executed");
            clearTimeout(setTimer);
        }

    }, [onTimeout, timeout]);


    useEffect(() => {
        console.log("Set Interval function has been started");

       const intervalTimer =  setInterval(() => {

        setRemainingTime(prevRemainingTime => prevRemainingTime - 100);

    }, 100);

    return () => {

        console.log("Clear Interval function has been executed");

        clearInterval(intervalTimer);
    }

    }, []);

    
    

    return(

        <progress id="question-time" max={timeout} value={remainingTime} className="mode"> </progress>
    );
}