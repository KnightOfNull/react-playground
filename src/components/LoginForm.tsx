import { z } from 'zod'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'

const LoginSchema = z.object({
    email: z.string().email('Invalid email'),
    password: z.string().min(8, 'Too short!')
})

export function LoginForm() {
    const { register, handleSubmit, formState: { errors } } = useForm({
        resolver: zodResolver(LoginSchema)
    })
    const onSubmit = (data: any) => { console.log(data) }

    return (
        <form onSubmit={handleSubmit(onSubmit)} className='flex flex-col gap-4 max-w-sm'>
            <input type="email" {...register('email')} />
            {errors.email && <p className='text-red-500'>{errors.email.message as string}</p>}

            <input type="password" {...register('password')} />
            {errors.password && <p className='text-red-500'>{errors.password.message as string}</p>}

            <button type='submit'>Login</button>
        </form>
    )
}