import React from 'react';

//defining mydashboard component as a named function, creating a variable for user name and dynamic greeting
//and a boolean to indicate premiun status. 
function MyDynamicDashboard() {
  const userName = "Launchcode";
  const greeting = `Hello , ${userName} , Welcome to our dashboard.`;

  //boolean to check if the user has premium
  const isPremium = true;
  const premiumUser = isPremium
    ? "Thank you for being our premium member!"
    : "Please upgrade your plan to premium to exclusive features. "

  //creating array of task object fot the task list for render task list
  const myTask =[
    { task: "Make a copy of your project tracker, add your name and submit", completed: true},
    { task: "Complete your Ideation sheet and submit", completed: true},
    { task: "Get started on your palnning sheet", completed: false},
    { task: "After receive approvel, Start coding", completed: false},
    { task: "Prepare for presentation", completed: true}
  ];

  //displaying complete and incompleted tasks
  const taskCompleted = myTask.filter((task) => task.completed).length;
  const taskInCompleted = myTask.length - taskCompleted;

  //getting todays date as a string
  const todayDate = new Date().toLocaleDateString();


// rendering jsx
  return (
    <div style={{fontFamily: "Arial", padding: 10, margin: "10px"}}>
      <p><strong>Today's date:</strong> {todayDate}</p>
      <h1>{greeting}</h1>

      {/* displaying conditional premium message */}
      <p>{premiumUser}</p>

      {/* displaying task list dynamically */}
      <h2>Your Tasks:</h2>
      <ul>
        {myTask.map((taskItem, index) =>(
          <li
            key={index}
            style={{color:taskItem.completed ? "green" : "red"}}
          >
            {/* displaying emojis depending on completion */}
            {taskItem.task} {taskItem.completed ? "✅" : "❌"}

          </li>
        )
        )}
      </ul>
      {/* showing task count */}
      <p>
        ✅ Completed Tasks: {taskCompleted} | ❌ Incompleted Tasks: {taskInCompleted}
      </p>
           
    </div>
  )
}
export default MyDynamicDashboard;
