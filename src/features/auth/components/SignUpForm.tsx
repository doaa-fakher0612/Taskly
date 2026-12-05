import { useForm, type SubmitHandler } from 'react-hook-form'
import Eye from '../../../assets/eye.svg'
import EyeOff from '../../../assets/eyeOff.svg'
import React from 'react'
export default function SignUpForm() {
  // Define the form values type
  type FormValues = {
    name: string
    email: string
    password: string
    confirmPassword: string
    jobTitle: string
  }

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>()

  const onSubmit: SubmitHandler<FormValues> = (data) => console.log(data)

  const [showPassword, setShowPassword] = React.useState(false)
  return (
    <>
      <div className="bg-background flex w-full max-w-[576px] flex-col items-center justify-between gap-4 rounded-md p-12">
        <h2 className="text-primary text-heading-h1">Create your workspace</h2>
        <p className="text-palette-012 text-body-medium-2">
          Join the editorial approach to task management.
        </p>

        <form
          className="flex w-full flex-col gap-6"
          onSubmit={handleSubmit(onSubmit)}
        >
          <div className="flex flex-col gap-2">
            <label className="text-palette-012 text-micro">Name</label>
            <input
              type="text"
              {...register('name', { required: true })}
              placeholder="Enter Your Full Name"
              className="bg-palette-002 text-color-007 w-full rounded-md border-0 p-4 outline-none"
            />
            {errors.name && (
              <span className="text-red-500">{errors.name.message}</span>
            )}
            <p className="text-palette-073 text-caption-2">
              3-50 characters, letters only
            </p>
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-palette-012 text-micro">Email</label>
            <input
              type="email"
              {...register('email', { required: true })}
              placeholder="yourname@company.com"
              className="bg-palette-002 text-color-007 w-full rounded-md border-0 p-4 outline-none"
            />
            {errors.email && (
              <span className="color-error">{errors.email.message}</span>
            )}
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-palette-012 text-micro">
              JOB TITLE (OPTIONAL)
            </label>
            <input
              type="text"
              {...register('jobTitle', { required: false })}
              placeholder="e.g. Project Manager"
              className="bg-palette-002 text-color-007 w-full rounded-md border-0 p-4 outline-none"
            />
            {errors.jobTitle && (
              <span className="color-error">{errors.jobTitle.message}</span>
            )}
          </div>

          <div className="flex justify-between gap-4">
            <div className="flex flex-col gap-2">
              <label className="text-palette-012 text-micro">Password</label>
            <div className="relative flex items-center">
               <input
                type={showPassword ? 'text' : 'password'}
                {...register('password', { required: true })}
                placeholder="Enter Your Password"
                className="bg-palette-002 text-color-007 w-full rounded-md border-0 p-4 outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute top-1/2 right-4 -translate-y-1/2"
              >
                <img
                  src={showPassword ? Eye : EyeOff}
                  alt={showPassword ? 'Show password' : 'Hide password'}
                  className="h-5 w-5"
                />
              </button>
            </div>
              {errors.password && (
                <span className="color-error">{errors.password.message}</span>
              )}
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-palette-012 text-micro">
                Confirm Password
              </label>
              <input
                type="password"
                {...register('confirmPassword', { required: true })}
                placeholder="Confirm Your Password"
                className="bg-palette-002 text-color-007 w-full rounded-md border-0 p-4 outline-none"
              />
              {errors.confirmPassword && (
                <span className="color-error">
                  {errors.confirmPassword.message}
                </span>
              )}
            </div>
          </div>

          <button type="submit" className="bg-primary-gradient shadow-button w-full text-label-large text-background-default h-12 rounded-md">
            Create Account
          </button>
        </form>

      <div className="footer">
        <div></div>
        <div>
          <p className="text-palette-012">
            Already have an account? <a href="/login" className="text-primary ">Log in</a>
          </p>
        </div>
      </div>

      </div>
    </>
  )
}
