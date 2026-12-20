//Object de-structure and JSON API intro

const course = {
    courseName : "JS in Hindi",
    coursePrice : "999",
    courseInstructor : "Hitesh Sir"
}
  
// course.courseInstructor

const {courseName} = course //bar bar course.courseName type ki zrurt nhi h
console.log(courseName); 

const {courseInstructor: instructor} = course; //also can give nicknames to big words
console.log(instructor);

JSON API //object without  name
{
   "name": "Trisha",
   "email": "trisha@email.com"
}
//array of JSON 
[
    {},
    {},
    {}
]