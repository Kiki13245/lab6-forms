'use client';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useRouter } from 'next/navigation';

const schema = yup.object({
  user_name: yup.string().required('Имя обязательно'),
  email: yup.string().email('Неверный email').required('Email обязателен'),
  age: yup.number().typeError('Должно быть числом').positive().integer().required('Возраст обязателен'),
  password: yup.string().min(6, 'Минимум 6 символов').required('Пароль обязателен'),
  confirm_password: yup.string().oneOf([yup.ref('password')], 'Пароли не совпадают').required(),
});

type FormData = yup.InferType<typeof schema>;

export default function RegisterPage() {
  const router = useRouter();
  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
    resolver: yupResolver(schema),
  });

  const onSubmit = (data: FormData) => {
    console.log(data);
    router.push('/posts');
  };

  return (
    <div className="max-w-md mx-auto p-8">
      <h1 className="text-2xl font-bold">Регистрация</h1>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div><input {...register('user_name')} placeholder="Имя" className="border p-2 w-full" /><p className="text-red-500">{errors.user_name?.message}</p></div>
        <div><input {...register('email')} placeholder="Email" className="border p-2 w-full" /><p className="text-red-500">{errors.email?.message}</p></div>
        <div><input type="number" {...register('age')} placeholder="Возраст" className="border p-2 w-full" /><p className="text-red-500">{errors.age?.message}</p></div>
        <div><input type="password" {...register('password')} placeholder="Пароль" className="border p-2 w-full" /><p className="text-red-500">{errors.password?.message}</p></div>
        <div><input type="password" {...register('confirm_password')} placeholder="Подтвердите" className="border p-2 w-full" /><p className="text-red-500">{errors.confirm_password?.message}</p></div>
        <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded">Зарегистрироваться</button>
      </form>
    </div>
  );
}