import type { UseFormRegisterReturn } from 'react-hook-form'
import { useState } from 'react'
import React from 'react'
import Eye from '../../../assets/eye.svg'
import EyeOff from '../../../assets/eyeOff.svg'

export interface FormFieldProps {
  label: string
  labelClassName: string
  name: string
  type?: string
  placeholder: string
  hint?: string
  className?: string
  inputClassName?: string
  registration: UseFormRegisterReturn
  error?: string
}

export default function FormField({
  label,
  labelClassName,
  name,
  type,
  placeholder,
  hint,
  className,
  inputClassName,
  registration,
  error,
}: FormFieldProps) {
  const [showPassword, setShowPassword] = React.useState(false)

  return (
    <div className={className}>
      <label htmlFor={name} className={labelClassName}>
        {label}
      </label>
    <div className="relative">
         <input
        id={name}
        type={type === 'password' && showPassword ? 'text' : type}
        placeholder={placeholder}
        className={inputClassName}
        {...registration}
      />
      {type === "password" && (
  <button
    type="button"
    onClick={() => setShowPassword(!showPassword)}
    className="absolute right-3 top-1/2 -translate-y-1/2"
  >
    <img
      src={showPassword ? EyeOff : Eye}
      alt="Toggle password visibility"
    />
  </button>
)}
    </div>
      {hint && <p className="text-palette-073 text-caption-2">{hint}</p>}
      {error && <p className="text-sm text-red-500">{error}</p>}
    </div>
  )
}
