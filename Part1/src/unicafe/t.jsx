import { useState } from 'react';

const Comment = ({ onClick, content }) => {
    return (
        <button onClick={onClick}>{content}</button>
    );
}

const Statistics = ({ name1, name2, name3, name4, name5, name6, number1, number2, number3, number4, number5, number6 }) => {
    // Check if there's any feedback before rendering statistics
    if (number1 + number2 + number3 === 0) {  // Check based on props (number1, number2, number3)
        return (
            <div>
                <p>No feedback</p>  {/* Corrected logic for checking feedback */}
            </div>
        );
    }

    return (
        <div>
            <div>{name1}: {number1}</div>
            <div>{name2}: {number2}</div>
            <div>{name3}: {number3}</div>
            <div>{name4}: {number4}</div>
            <div>{name5}: {number5}</div>
            <div>{name6}: {number6}</div>
        </div>
    );
}

const App = () => {
    // Save clicks of each button to its own state
    const [good, setGood] = useState(0);
    const [neutral, setNeutral] = useState(0);
    const [bad, setBad] = useState(0);

    return (
        <div>
            <h1>Give Feedback</h1>
            <Comment onClick={() => setGood(good + 1)} content="good" />
            <Comment onClick={() => setNeutral(neutral + 1)} content="neutral" />
            <Comment onClick={() => setBad(bad + 1)} content="bad" />

            <h1>Statistics</h1>
            <Statistics
                name1="good" number1={good}
                name2="neutral" number2={neutral}
                name3="bad" number3={bad}
                name4="all" number4={good + neutral + bad}
                name5="average" number5={((good - bad) / (good + neutral + bad)) || 0}  // Handle division by zero
                name6="positive" number6={`${(good / (good + bad + neutral)) * 100 || 0}%`}  // Handle division by zero
            />
        </div>
    );
}

export default App;
