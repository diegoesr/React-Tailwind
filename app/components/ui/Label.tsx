interface Props extends React.LabelHTMLAttributes<HTMLLabelElement> {}

export function Label({children, ...props}: Props) {
  return (
   <label 
        htmlFor='email'
        className="block text-xs font-medium leading-6 text-gray-500"
        {...props}
    >
        {children}
    </label>
  )
}

export default Label
