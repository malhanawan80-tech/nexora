'use client'

import { forwardRef, type ReactNode, type InputHTMLAttributes, type TextareaHTMLAttributes } from 'react'
import { cn } from '@/lib/utils'
import { motion, AnimatePresence } from 'framer-motion'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
  hint?: string
  leftIcon?: ReactNode
  rightIcon?: ReactNode
  floatingLabel?: boolean
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      label,
      error,
      hint,
      leftIcon,
      rightIcon,
      floatingLabel = true,
      className = '',
      id,
      type = 'text',
      disabled,
      required,
      ...props
    },
    ref
  ) => {
    const inputId = id || label?.toLowerCase().replace(/\s+/g, '-')
    const hasError = !!error
    const hasValue = props.value || props.defaultValue

    return (
      <div className={cn('relative w-full', className)}>
        {leftIcon && (
          <div className="absolute left-4 top-1/2 -translate-y-1/2 text-nexora-muted pointer-events-none">
            {leftIcon}
          </div>
        )}
        {rightIcon && (
          <div className="absolute right-4 top-1/2 -translate-y-1/2 text-nexora-muted pointer-events-none">
            {rightIcon}
          </div>
        )}
        <motion.input
          ref={ref}
          id={inputId}
          type={type}
          disabled={disabled}
          required={required}
          className={cn(
            'w-full bg-nexora-dark border rounded-xl transition-all duration-fast ease-spring',
            'placeholder:text-nexora-muted/50',
            'focus:outline-none focus:ring-2 focus:ring-nexora-electric-purple focus:border-transparent',
            'disabled:opacity-50 disabled:cursor-not-allowed',
            floatingLabel && 'pt-6 pb-2',
            !floatingLabel && 'py-3',
            leftIcon && 'pl-12',
            rightIcon && 'pr-12',
            hasError
              ? 'border-nexora-accent-pink/50 focus:ring-nexora-accent-pink'
              : 'border-nexora-border hover:border-nexora-electric-purple/30',
            className
          )}
          {...props}
        />
        {floatingLabel && label && (
          <motion.label
            htmlFor={inputId}
            className={cn(
              'absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none transition-all duration-fast ease-spring',
              'text-body-md text-nexora-muted',
              (hasValue || props.placeholder) && 'top-2 -translate-y-0 text-caption text-nexora-electric-purple',
              hasError && 'text-nexora-accent-pink',
              disabled && 'opacity-50'
            )}
          >
            {label}
            {required && <span className="text-nexora-accent-pink ml-1" aria-hidden="true">*</span>}
          </motion.label>
        )}
        {!floatingLabel && label && (
          <label
            htmlFor={inputId}
            className="block text-body-sm font-medium text-nexora-white mb-2"
          >
            {label}
            {required && <span className="text-nexora-accent-pink ml-1" aria-hidden="true">*</span>}
          </label>
        )}
        <AnimatePresence>
          {hasError && (
            <motion.p
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              className="mt-2 text-body-sm text-nexora-accent-pink flex items-center gap-1"
              role="alert"
            >
              <svg className="w-4 h-4 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
              {error}
            </motion.p>
          )}
        </AnimatePresence>
        <AnimatePresence>
          {hint && !hasError && (
            <motion.p
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              className="mt-2 text-body-sm text-nexora-muted"
            >
              {hint}
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    )
  }
)

Input.displayName = 'Input'

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string
  error?: string
  hint?: string
  floatingLabel?: boolean
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  (
    {
      label,
      error,
      hint,
      floatingLabel = true,
      className = '',
      id,
      disabled,
      required,
      ...props
    },
    ref
  ) => {
    const inputId = id || label?.toLowerCase().replace(/\s+/g, '-')
    const hasError = !!error
    const hasValue = props.value || props.defaultValue

    return (
      <div className={cn('relative w-full', className)}>
        <motion.textarea
          ref={ref}
          id={inputId}
          disabled={disabled}
          required={required}
          className={cn(
            'w-full bg-nexora-dark border rounded-xl transition-all duration-fast ease-spring resize-y min-h-[120px]',
            'placeholder:text-nexora-muted/50',
            'focus:outline-none focus:ring-2 focus:ring-nexora-electric-purple focus:border-transparent',
            'disabled:opacity-50 disabled:cursor-not-allowed',
            floatingLabel && 'pt-6 pb-4',
            !floatingLabel && 'py-4 px-4',
            hasError
              ? 'border-nexora-accent-pink/50 focus:ring-nexora-accent-pink'
              : 'border-nexora-border hover:border-nexora-electric-purple/30',
            className
          )}
          {...props}
        />
        {floatingLabel && label && (
          <motion.label
            htmlFor={inputId}
            className={cn(
              'absolute left-4 top-4 pointer-events-none transition-all duration-fast ease-spring',
              'text-body-md text-nexora-muted',
              (hasValue || props.placeholder) && 'top-2 text-caption text-nexora-electric-purple',
              hasError && 'text-nexora-accent-pink',
              disabled && 'opacity-50'
            )}
          >
            {label}
            {required && <span className="text-nexora-accent-pink ml-1" aria-hidden="true">*</span>}
          </motion.label>
        )}
        {!floatingLabel && label && (
          <label
            htmlFor={inputId}
            className="block text-body-sm font-medium text-nexora-white mb-2"
          >
            {label}
            {required && <span className="text-nexora-accent-pink ml-1" aria-hidden="true">*</span>}
          </label>
        )}
        <AnimatePresence>
          {hasError && (
            <motion.p
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              className="mt-2 text-body-sm text-nexora-accent-pink flex items-center gap-1"
              role="alert"
            >
              <svg className="w-4 h-4 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
              {error}
            </motion.p>
          )}
        </AnimatePresence>
        <AnimatePresence>
          {hint && !hasError && (
            <motion.p
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              className="mt-2 text-body-sm text-nexora-muted"
            >
              {hint}
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    )
  }
)

Textarea.displayName = 'Textarea'

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string
  error?: string
  hint?: string
  options: { value: string; label: string; disabled?: boolean }[]
  placeholder?: string
  floatingLabel?: boolean
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  (
    {
      label,
      error,
      hint,
      options,
      placeholder,
      floatingLabel = true,
      className = '',
      id,
      disabled,
      required,
      ...props
    },
    ref
  ) => {
    const inputId = id || label?.toLowerCase().replace(/\s+/g, '-')
    const hasError = !!error
    const hasValue = props.value || props.defaultValue

    return (
      <div className={cn('relative w-full', className)}>
        <motion.select
          ref={ref}
          id={inputId}
          disabled={disabled}
          required={required}
          className={cn(
            'w-full bg-nexora-dark border rounded-xl transition-all duration-fast ease-spring appearance-none',
            'focus:outline-none focus:ring-2 focus:ring-nexora-electric-purple focus:border-transparent',
            'disabled:opacity-50 disabled:cursor-not-allowed',
            floatingLabel && 'pt-6 pb-2',
            !floatingLabel && 'py-3 px-4 pr-10',
            hasError
              ? 'border-nexora-accent-pink/50 focus:ring-nexora-accent-pink'
              : 'border-nexora-border hover:border-nexora-electric-purple/30',
            className
          )}
          {...props}
        >
          {placeholder && (
            <option value="" disabled>
              {placeholder}
            </option>
          )}
          {options.map((option) => (
            <option key={option.value} value={option.value} disabled={option.disabled}>
              {option.label}
            </option>
          ))}
        </motion.select>
        <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-nexora-muted">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
        {floatingLabel && label && (
          <motion.label
            htmlFor={inputId}
            className={cn(
              'absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none transition-all duration-fast ease-spring',
              'text-body-md text-nexora-muted',
              (hasValue || placeholder) && 'top-2 -translate-y-0 text-caption text-nexora-electric-purple',
              hasError && 'text-nexora-accent-pink',
              disabled && 'opacity-50'
            )}
          >
            {label}
            {required && <span className="text-nexora-accent-pink ml-1" aria-hidden="true">*</span>}
          </motion.label>
        )}
        {!floatingLabel && label && (
          <label
            htmlFor={inputId}
            className="block text-body-sm font-medium text-nexora-white mb-2"
          >
            {label}
            {required && <span className="text-nexora-accent-pink ml-1" aria-hidden="true">*</span>}
          </label>
        )}
        <AnimatePresence>
          {hasError && (
            <motion.p
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              className="mt-2 text-body-sm text-nexora-accent-pink flex items-center gap-1"
              role="alert"
            >
              <svg className="w-4 h-4 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
              {error}
            </motion.p>
          )}
        </AnimatePresence>
        <AnimatePresence>
          {hint && !hasError && (
            <motion.p
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              className="mt-2 text-body-sm text-nexora-muted"
            >
              {hint}
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    )
  }
)

Select.displayName = 'Select'

interface CheckboxProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string
  description?: string
}

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  ({ label, description, className = '', id, ...props }, ref) => {
    const inputId = id || label.toLowerCase().replace(/\s+/g, '-')

    return (
      <label className={cn('flex items-start gap-3 cursor-pointer', className)}>
        <div className="relative flex items-center justify-center mt-0.5">
          <motion.input
            ref={ref}
            type="checkbox"
            id={inputId}
            className={cn(
              'appearance-none w-5 h-5 rounded-lg border-2 transition-all duration-fast ease-spring',
              'bg-nexora-dark border-nexora-border',
              'checked:bg-gradient-to-r checked:from-nexora-electric-purple checked:to-nexora-accent-cyan checked:border-transparent',
              'focus:outline-none focus:ring-2 focus:ring-nexora-electric-purple focus:ring-offset-2 focus:ring-offset-nexora-black',
              'disabled:opacity-50 disabled:cursor-not-allowed',
            )}
            {...props}
          />
          <motion.span
            className="absolute w-5 h-5 flex items-center justify-center text-nexora-white"
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: props.checked ? 1 : 0, rotate: props.checked ? 0 : -180 }}
            transition={{ type: 'spring', stiffness: 260, damping: 20 }}
          >
            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
            </svg>
          </motion.span>
        </div>
        <div className="min-w-0">
          <span className="block text-body-md text-nexora-white font-medium">{label}</span>
          {description && (
            <span className="block text-body-sm text-nexora-muted mt-0.5">{description}</span>
          )}
        </div>
      </label>
    )
  }
)

Checkbox.displayName = 'Checkbox'

interface RadioGroupProps {
  label: string
  options: { value: string; label: string; description?: string; disabled?: boolean }[]
  value: string
  onChange: (value: string) => void
  className?: string
  orientation?: 'horizontal' | 'vertical'
}

export function RadioGroup({
  label,
  options,
  value,
  onChange,
  className = '',
  orientation = 'vertical',
}: RadioGroupProps) {
  return (
    <fieldset className={cn('w-full', className)}>
      <legend className="text-body-sm font-medium text-nexora-white mb-3">{label}</legend>
      <div
        className={cn(
          'flex gap-4',
          orientation === 'horizontal' ? 'flex-row flex-wrap' : 'flex-col'
        )}
        role="radiogroup"
        aria-label={label}
      >
        {options.map((option) => (
          <label
            key={option.value}
            className={cn(
              'flex items-center gap-3 cursor-pointer relative',
              orientation === 'horizontal' && 'flex-1 min-w-[150px]'
            )}
          >
            <input
              type="radio"
              name={label.toLowerCase().replace(/\s+/g, '-')}
              value={option.value}
              checked={value === option.value}
              onChange={() => onChange(option.value)}
              disabled={option.disabled}
              className={cn(
                'appearance-none w-5 h-5 rounded-full border-2 transition-all duration-fast ease-spring',
                'bg-nexora-dark border-nexora-border',
                'checked:border-nexora-electric-purple',
                'focus:outline-none focus:ring-2 focus:ring-nexora-electric-purple focus:ring-offset-2 focus:ring-offset-nexora-black',
                'disabled:opacity-50 disabled:cursor-not-allowed',
                'relative'
              )}
            />
            <motion.span
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-nexora-electric-purple"
              initial={{ scale: 0 }}
              animate={{ scale: value === option.value ? 1 : 0 }}
              transition={{ type: 'spring', stiffness: 260, damping: 20 }}
            />
            <div className="ml-2 min-w-0">
              <span className="block text-body-md text-nexora-white font-medium">{option.label}</span>
              {option.description && (
                <span className="block text-body-sm text-nexora-muted mt-0.5">{option.description}</span>
              )}
            </div>
          </label>
        ))}
      </div>
    </fieldset>
  )
}

interface SwitchProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string
  description?: string
}

export const Switch = forwardRef<HTMLInputElement, SwitchProps>(
  ({ label, description, className = '', id, ...props }, ref) => {
    const inputId = id || label.toLowerCase().replace(/\s+/g, '-')

    return (
      <label className={cn('flex items-center gap-3 cursor-pointer', className)}>
        <div className="relative">
          <motion.input
            ref={ref}
            type="checkbox"
            id={inputId}
            role="switch"
            className="appearance-none w-11 h-6 rounded-full bg-nexora-border transition-all duration-fast ease-spring
              checked:bg-gradient-to-r checked:from-nexora-electric-purple checked:to-nexora-accent-cyan
              focus:outline-none focus:ring-2 focus:ring-nexora-electric-purple focus:ring-offset-2 focus:ring-offset-nexora-black
              disabled:opacity-50 disabled:cursor-not-allowed"
            {...props}
          />
          <motion.span
            className="absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-nexora-white shadow-md transition-transform duration-fast ease-spring
              checked:translate-x-5"
            initial={{ x: props.checked ? 24 : 0 }}
            animate={{ x: props.checked ? 24 : 0 }}
          />
        </div>
        <div>
          <span className="block text-body-md text-nexora-white font-medium">{label}</span>
          {description && (
            <span className="block text-body-sm text-nexora-muted mt-0.5">{description}</span>
          )}
        </div>
      </label>
    )
  }
)

Switch.displayName = 'Switch'

interface LabelProps extends React.LabelHTMLAttributes<HTMLLabelElement> {
  required?: boolean
}

export const Label = forwardRef<HTMLLabelElement, LabelProps>(
  ({ children, required, className = '', ...props }, ref) => (
    <label
      ref={ref}
      className={cn('block text-body-sm font-medium text-nexora-white', className)}
      {...props}
    >
      {children}
      {required && <span className="text-nexora-accent-pink ml-1" aria-hidden="true">*</span>}
    </label>
  )
)

Label.displayName = 'Label'