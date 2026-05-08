import React, { useId} from 'react'

const Input = React.forwardRef( function Input ({
  label,
  type = 'text',
  className = '',
  ...props
  },ref) {

    const id = useId();

    return (
      <div 
      className='w-full'>
      {
        label && <label 
        className='inline-block  mb-1 pl-1 text-sm font-medium text-gray-700'
         htmlFor={id}>
          {label}
          </label>
      }
      <input 
      type={type}
      className={`w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${className} `}
      ref={ref}
      id={id}
      {...props}
      />
      
          </div>
    )
})

export default Input
