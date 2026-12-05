class Solution {
    /**
     * @param {number[]} students
     * @param {number[]} sandwiches
     * @return {number}
     */
    countStudents(students, sandwiches) {
    const students1 = students.filter(student => student === 1)
    const students0 = students.filter(student => student === 0)
    
    
    for (let i = 0; i < sandwiches.length; i++) {
       if (sandwiches[i] === 0 && students0.length !==0) {
        students0.pop()
       } else if (sandwiches[i] === 1 && students1.length !== 0) {
        students1.pop()
       } else {break}

    } 
    return students0.length + students1.length; 
    }

}
