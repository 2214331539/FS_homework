import { useState,useEffect } from 'react'

const Comment = ({onClick,content})=>{
    return(
        <button onClick = {onClick}>{content}</button>
    )
}

const Statistics = ({name1,name2,name3,name4,name5,name6,number1,number2,number3,number4,number5,number6})=>{
    if(number1 + number2 + number3 === 0){
        return(
            <div>
                <p>"No feedback"</p>
            </div>
        )
    }
    
    return (
        <div>
            <table>
                <tbody>
                    <tr>
                        <td>{name1}</td>
                        <td>{number1}</td>
                    </tr>
                    <tr>
                        <td>{name2}</td>
                        <td>{number2}</td>
                    </tr>
                    <tr>
                        <td>{name3}</td>
                        <td>{number3}</td>
                    </tr>
                    <tr>
                        <td>{name4}</td>
                        <td>{number4}</td>
                    </tr>
                    <tr>
                        <td>{name5}</td>
                        <td>{number5}</td>
                    </tr>
                    <tr>
                        <td>{name6}</td>
                        <td>{number6}</td>
                    </tr>
                </tbody>

            </table>
        </div>
    )
}

const Sayings = ({saying,nextSaying,vote})=>{
    return(
        <div>
            <button onClick={nextSaying}>next anecdotes</button>
            <button onClick={vote}>vote</button>
            <div>{saying}</div>
        </div>
    )
}

const Mostsayings = ({saying})=>{
    return(
        <div>
            {saying}
        </div>
    )
}

const App = () => {
  // save clicks of each button to its own state
  const [good, setGood] = useState(0)
  const [neutral, setNeutral] = useState(0)
  const [bad, setBad] = useState(0)

  const [selected,setSelected] = useState(0)
  const [votes,setVotes] = useState({0:0,1:0,2:0,3:0,4:0,5:0,6:0,7:0})
  const anecdotes = [
    'If it hurts, do it more often.',
    'Adding manpower to a late software project makes it later!',
    'The first 90 percent of the code accounts for the first 90 percent of the development time...The remaining 10 percent of the code accounts for the other 90 percent of the development time.',
    'Any fool can write code that a computer can understand. Good programmers write code that humans can understand.',
    'Premature optimization is the root of all evil.',
    'Debugging is twice as hard as writing the code in the first place. Therefore, if you write the code as cleverly as possible, you are, by definition, not smart enough to debug it.',
    'Programming without an extremely heavy use of console.log is same as if a doctor would refuse to use x-rays or blood tests when diagnosing patients.',
    'The only way to go fast, is to go well.'
  ]

  const topKey = Object.keys(votes).reduce((a,b)=>votes[a] >= votes[b]? a:b)
  console.log(topKey)
  console.log(votes)

  return (
    <div>
        <h1>Give Feedback</h1>
        <Comment onClick={()=>setGood(good+1)} content="good"/>
        <Comment onClick={()=>setNeutral(neutral+1)} content="neutral"/>
        <Comment onClick={()=>setBad(bad+1)} content="bad"/>
        
        <h1>statistics</h1>
        <Statistics 
            name1="good" number1={good}
            name2="neutral" number2={neutral}
            name3="bad" number3={bad}
            name4="all" number4={good+bad+neutral}
            name5="average" number5={(good-bad)/(good+neutral+bad||0)}
            name6="positive" number6={`${(good / (good + bad + neutral)) * 100||0}%`}
        />
        
        <Sayings saying={anecdotes[selected]} nextSaying={()=>setSelected(Math.floor(Math.random()*8))} vote={()=>setVotes(prev => ({ ...prev, [selected]: prev[selected] + 1 }))}/>
        <h1>Anecdote with most votes</h1>
        <Mostsayings saying={anecdotes[topKey]}/>
    </div>
  )
}

export default App