//import {Input} from '@/components/ui/Input';
//import {Label} from '@/components/ui/Label';
//import {Button} from '@/components/ui/Button';

import {Button, Input, Label } from "@/components/ui";

export default function Example() {
  return (
    <>
      {/*
        This example requires updating your template:

        ```
        <html class="h-full bg-gray-900">
        <body class="h-full">
        ```
      */}
      <div className="flex min-h-full flex-col justify-center px-6 py-12 lg:px-8">
        <div className="sm:mx-auto sm:w-full sm:max-w-sm">
          <img
            alt="Your Company"
            src="https://tailwindcss.com/plus-assets/img/logos/mark.svg?color=indigo&shade=500"
            className="mx-auto h-10 w-auto"
          />
          <h2 className="mt-10 text-center text-2xl/9 font-bold tracking-tight text-white">Sign in to your account</h2>
        </div>

        <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-sm">
          <form action="#" method="POST" className="space-y-6">
           <div>
              <Label htmlFor='email'>
                Email Address
              </Label>
              <div className="mt-2">
                <Input 
                id='email'
                name='email'
                type='email'
                required
                placeholder='email@gmail.com'/>
              </div>
            </div> 
          
          <div>
              <Label htmlFor='name'>
                Name
              </Label>
              <div className="mt-2">
                <Input 
                id='name'
                name='name'
                type='text'
                required
                placeholder='John'/>
              </div>
            </div> 
          <div>
              <Label htmlFor='lastname'>
                Last Name
              </Label>
              <div className="mt-2">
                <Input 
                id='lastname'
                name='lastname'
                type='text'
                required
                placeholder='Marston'/>
              </div>
          </div> 
          
          <div className="mt-6">
              <div className="flex items-center justify-between">
              <Label htmlFor='password'>
                Password
              </Label>
                <div className="text-sm">
                  <a href="#" className="font-semibold text-indigo-400 hover:text-indigo-300">
                    Forgot password?
                  </a>
                </div>
              </div>
              <div className="mt-2">
                  <Input placeholder='********'/>
              </div>
            </div>

            <div>
              <Button type="submit">Sign in</Button>
            </div>

            
          </form>

          <p className="mt-10 text-center text-sm/6 text-gray-400">
            Not a member?{' '}
            <a href="#" className="font-semibold text-indigo-400 hover:text-indigo-300">
              Start a 14 day free trial
            </a>
          </p>
        </div>
      </div>
    </>
  )
}
