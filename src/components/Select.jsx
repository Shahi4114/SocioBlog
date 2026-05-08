import React, {useId} from 'react'

function Select({
    options,
    label,
    className = '',
    ...props
},ref) {
  const id = useId();
  return (
    <div className='w-full'>
        { 
        label && <label
        className='inline-block  mb-1 pl-1 text-sm font-medium text-gray-700'
         htmlFor={id}></label>
        }
      <select
      {...props}
      id={id}
      ref={ref}
      className={
        `w-full px-4 py-2 border rounded-md 
        focus:outline-none focus:ring-2 
        focus:ring-blue-500 ${className}`
      }>
        {
            options?.map( (option) => (
                <option key={option} value={option}>
                    {option}
                </option>
            ))
        }
        </select>
    </div>
  )
}

export default React.forwardRef(Select)
