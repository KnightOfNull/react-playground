import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'

const FormSchema = z.object({
    username: z.string().min(3, 'Username too short'),
    bio: z.string().min(10, 'Bio too short')
})

type FormValues = z.infer<typeof FormSchema>

export function ResetFormV3() {
    const { register, handleSubmit, formState: { errors }, reset } = useForm<FormValues>({
        resolver: zodResolver(FormSchema)
    })
    const onSubmit = (data: FormValues) => {
        console.log(data)
        reset()
    }

    return (
        <form onSubmit={handleSubmit(onSubmit)}>
            <input type="text" {...register('username')} />
            {errors.username && <p className='text-red-500'>{errors.username.message}</p>}

            <input type="text" {...register('bio')} />
            {errors.bio && <p className='text-red-500'>{errors.bio.message}</p>}

            <button type="submit">Update</button>
        </form>
    )
}