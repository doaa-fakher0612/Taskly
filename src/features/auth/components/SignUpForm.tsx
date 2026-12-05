import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { signupSchema, type SignupFormData } from '../schemas/signup.schema'
import {useNavigate} from 'react-router-dom'
import FormField from './FormField'
import { useState } from "react";
import React from 'react'

export default function SignUpForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SignupFormData>({ resolver: zodResolver(signupSchema) })

  const navigate = useNavigate();
  const onSubmit = (data: SignupFormData) => {
    console.log(data)
    navigate('/login')
};


const [showPassword, setShowPassword] = React.useState(false)

  return (
    <div className="bg-background  w-full max-w-[576px] flex-col items-center justify-between gap-4 rounded-md p-12">
    <div className="flex flex-col items-center justify-center gap-4">
      <h2 className="text-primary text-heading-h1">Create your workspace</h2>
      <p className="text-palette-012 text-body-medium-2">
        Join the editorial approach to task management.
      </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="flex w-full flex-col gap-6" >
        <FormField
          label="Name"
          labelClassName="text-palette-012 text-micro"
          name="fullname"
          type="text"
          className="flex flex-col gap-2"
          inputClassName="w-full p-2 rounded-md outline-none bg-palette-002"
          hint="3-50 characters, letters only."
          placeholder="Enter your full name"
          registration={register('fullname')}
          error={errors.fullname?.message}
        />

        <FormField
          label="Email"
          labelClassName="text-palette-012 text-micro"
          name="email"
          type="email"
          className="flex flex-col gap-2 mb-4 "
          inputClassName="w-full p-2 rounded-md outline-none bg-palette-002"
          placeholder="yourname@company.com"
          registration={register('email')}
          error={errors.email?.message}
        />

        <FormField
          label="Job Title"
          labelClassName="text-palette-012 text-micro" 
            name="jobTitle"     
            type="text"
            className="flex flex-col gap-2 mb-4"
            inputClassName="w-full p-2 rounded-md outline-none bg-palette-002"
            placeholder="Enter your job title"
            registration={register('jobTitle')}
            error={errors.jobTitle?.message}
          />

<div className="grid grid-cols-1 md:grid-cols-2 gap-4">

  {/* Password */}
  <FormField 
  label="Password"
  labelClassName="text-palette-012 text-micro"
  name="password"
  type="password"
  className="flex flex-col gap-2"
  inputClassName="w-full p-2 rounded-md outline-none bg-palette-002"
  hint="At least 8 characters, including uppercase, lowercase, and a number."
  placeholder="Create a password"
  registration={register('password')}
  error={errors.password?.message}
 />

  {/* Confirm Password */}
  <FormField 
  label="Confirm Password"
  labelClassName="text-palette-012 text-micro"
  name="confirmPassword"
  type="password"
  className="flex flex-col gap-2"
  inputClassName="w-full p-2 rounded-md outline-none bg-palette-002"
  placeholder="Confirm your password"

  registration={register('confirmPassword')}
  error={errors.confirmPassword?.message}
 />

  {/* Password Requirements */}
  <div className="md:col-span-2">
    {/* Requirements */}
  </div>

</div>
        
      <button type="submit" className="bg-primary-gradient shadow-button w-full text-label-large text-background-default h-12 rounded-md">
            Create Account
          </button>
      </form>


      <div className="footer flex flex-col items-center justify-center gap-4">
        <div></div>
        <div>
          <p className="text-palette-012">
            Already have an account? <a href="/login" className="text-primary ">Log in</a>
          </p>
        </div>
      </div>
    </div>
  )
}
