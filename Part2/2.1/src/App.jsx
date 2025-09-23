// 2.1-2.5
const Header = ({courseName}) => <h1>{courseName}</h1>;

const Content = ({parts}) => (
  <div>
    {parts.map(part => <Part key={part.id} part={part} />)}
  </div>
);

const Part = ({part}) => (
  <div>
    <p>
      {part.name}: {part.exercises}
    </p>
  </div>
);

const Total = ({exercises}) => <p>Number of exercises: {exercises}</p>;

const Course = ({course}) => {
  const exercises = course.exercisesTotal();

  return (
    <div>
      <Header courseName={course.name} />
      <Content parts={course.parts} />
      <Total exercises={exercises} /> 
    </div>
  );
};

const App = () => {
  const courses = [
    {
      name: 'Half Stack application development',
      id: 1,
      exercisesTotal: function() {
        return this.parts.reduce((acc, current) => acc + current.exercises, 0);
      },
      parts: [
        {
          name: 'Fundamentals of React',
          exercises: 10,
          id: 1
        },
        {
          name: 'Using props to pass data',
          exercises: 7,
          id: 2
        },
        {
          name: 'State of a component',
          exercises: 14,
          id: 3
        },
        {
          name: 'Redux',
          exercises: 11,
          id: 4
        }
      ]
    }, 
    {
      name: 'Node.js',
      id: 2,
      exercisesTotal: function() {
        return this.parts.reduce((acc, current) => acc + current.exercises, 0);
      },
      parts: [
        {
          name: 'Routing',
          exercises: 3,
          id: 1
        },
        {
          name: 'Middlewares',
          exercises: 7,
          id: 2
        }
      ]
    }
  ];

  return (
    <div>
      <Course course={courses[0]} />
      <Course course={courses[1]} />
    </div>
  );
};

export default App;
