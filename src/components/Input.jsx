import React, {useId} from 'react'
//Unique ID generate karta hai label-input linking ke liye, why this linking needed coz when Label pe click → input active.

const Input = React.forwardRef( function Input({//purpose=>Parent component ko input ka direct (ref access) ya control dena, sirf <Input /> dene se Parent directly input element ko access nahi kar sakta.
    label,
    type = "text",
    className = "",
    ...props // Placeholder, required, onChange etc.
},ref){// w/o ref => Parent ref kaam nahi karega.
    const id =useId()
    return (
        <div className = 'w-full'>
          {label && <label 
          className ='inline-block mb-1 pl-1' 
          htmlFor={id}> {/*Ye label us input ke liye hai jiska id same hai*/}
          {label}
          </label>
           }
           <input
           type={type}
           className={`px-3 py-2 rounded-lg bg-white text-black 
           outline-none focus:bg-gray-50 duration-200 border
            border-gray-200 w-full ${className}`}
            ref={ref}// it is the thing that will ge us the reference under parent component
            {...props}
            id={id}
            />       
        </div>
    )
})


export default Input;


// main goal hai => reusable custom input component banana, taaki har form me same styled input use ho.

//forwardRef do tariko se likh sakte ho:
//1. const Input = React.forwardRef(function Input(props, ref) {})
//2. function Select(props, ref) {}
//   export default React.forwardRef(Select).. ye select.jsx me use hua h

