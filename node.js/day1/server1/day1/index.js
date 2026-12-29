import http from 'http'
import {greet} from './control/greet.js'
import {add} from './control/math.js'
import {checkEvenOdd} from './control/number.js'
import { multi,sub } from './control/calculator.js'
const port=3000

const app=http.createServer()

console.log(greet("arun"));

console.log(add(20,30));
console.log(checkEvenOdd(7));

console.log(multi(6,4));
console.log(sub(10,5));




app.listen(port,()=>{
    console.log(`server running on http://localhost:${port}`);
    
})    