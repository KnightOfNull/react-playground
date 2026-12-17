import { useForm } from "react-hook-form";

interface FormValues {
    username: string,
    bio: string
}

export function ResetFormV2() {
    const { register, handleSubmit, formState: { errors }, reset } = useForm<FormValues>()
    const onSubmit = (data: FormValues) => {
        console.log(data);
        reset()
    }

    return (
        <form onSubmit={handleSubmit(onSubmit)}>
            <input type="text" {...register('username', { 
                required: 'Username is required',
                minLength: { 
                    value: 3,
                    message: 'Username too short'
                 }
             })} />
             {errors.username && <p className="text-red-500">{errors.username.message}</p>}

             <input type="text" {...register('bio', {
                required: 'Bio is required',
                minLength: {
                    value: 10,
                    message: 'Bio is too short'
                }
             })} />
             {errors.bio && <p className="text-red-500">{errors.bio.message}</p>}

             <button type="submit">Update</button>
        </form>
    )
}