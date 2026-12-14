export const courses0=[
 {name:'Database Management System',icon:'🗄️',branch:'CSE',semester:'5th',modules:9,notes:15,progress:60},
 {name:'Operating System',icon:'💻',branch:'CSE',semester:'5th',modules:12,notes:10,progress:54},
 {name:'Computer Networks',icon:'🛜',branch:'CSE',semester:'5th',modules:12,notes:14,progress:76},
 {name:'Data Structures & Algorithms',icon:'🌳',branch:'CSE',semester:'3rd',modules:14,notes:20,progress:70},
 {name:'Object Oriented Programming',icon:'☕',branch:'CSE',semester:'3rd',modules:10,notes:12,progress:82},
 {name:'Digital Electronics',icon:'🔌',branch:'ECE',semester:'4th',modules:8,notes:9,progress:45}];
export const tests=[
 {name:'Full DSA Mock Test - 1',type:'MCQ',detail:'25 Questions • 60 min • Mixed difficulty'},
 {name:'Amazon Coding Round (Mock)',type:'Coding',detail:'4 Questions • 90 min • Medium'},
 {name:'DS — Subject Test',type:'Subject',detail:'40 Questions • 45 min • Easy–Medium'},
 {name:'DBMS — Subject Test',type:'Subject',detail:'40 Questions • 45 min • Medium'},
 {name:'Aptitude Quick Test',type:'MCQ',detail:'20 Questions • 30 min • Beginner'}];
export const companies=[
 {name:'Amazon',icon:'📦',type:'Product',pages:23,problems:148,level:'Advanced'},
 {name:'Google',icon:'🔎',type:'Product',pages:19,problems:125,level:'Advanced'},
 {name:'Microsoft',icon:'🪟',type:'Product',pages:17,problems:185,level:'Advanced'},
 {name:'Adobe',icon:'🅰️',type:'Product',pages:12,problems:18,level:'Intermediate'},
 {name:'Oracle',icon:'🔴',type:'Product',pages:76,problems:75,level:'Intermediate'},
 {name:'Flipkart',icon:'🛍️',type:'Product',pages:17,problems:8,level:'Intermediate'},
 {name:'TCS',icon:'🏢',type:'Service',pages:20,problems:60,level:'Beginner'},
 {name:'Infosys',icon:'💠',type:'Service',pages:18,problems:50,level:'Beginner'}];
export const careers=[
 {name:'SDE Intern — Amazon',type:'Internship',duration:'3 Months',desc:'Software development internship opportunity.'},
 {name:'Microsoft Explore Internship',type:'Internship',duration:'2 Months',desc:'Early-career engineering internship.'},
 {name:'Google STEP Internship',type:'Internship',duration:'2 Months',desc:'Student Training in Engineering Program.'},
 {name:'Graduate Engineer Trainee',type:'Job',duration:'Full time',desc:'Entry-level engineering role for graduates.'},
 {name:'Junior Software Developer',type:'Job',duration:'Full time',desc:'Build and maintain software applications.'}];
export const starterCode=`function twoSum(nums, target) {
  const seen = new Map();
  for (let i = 0; i < nums.length; i++) {
    const need = target - nums[i];
    if (seen.has(need)) return [seen.get(need), i];
    seen.set(nums[i], i);
  }
  return [];
}

console.log(twoSum([2, 7, 11, 15], 9));`;
