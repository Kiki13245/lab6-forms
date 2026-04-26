'use client';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useRouter } from 'next/navigation';

const schema = yup.object({
  title: yup.string().required('Заголовок обязателен'),
  body: yup.string().required('Текст обязателен'),
});

type FormData = yup.InferType<typeof schema>;

export default function CreatePostPage() {
  const router = useRouter();
  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
    resolver: yupResolver(schema),
  });

  const onSubmit = async (data: FormData) => {
    await fetch('https://jsonplaceholder.typicode.com/posts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    router.push('/posts');
  };

  return (
    <div className="max-w-lg mx-auto p-8">
      <h1 className="text-2xl font-bold mb-4">Создать пост</h1>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <input {...register('title')} placeholder="Заголовок" className="border p-2 w-full" />
          <p className="text-red-500 text-sm">{errors.title?.message}</p>
        </div>
        <div>
          <textarea {...register('body')} placeholder="Текст поста" rows={5} className="border p-2 w-full" />
          <p className="text-red-500 text-sm">{errors.body?.message}</p>
        </div>
        <button type="submit" className="bg-green-500 text-white px-4 py-2 rounded">Создать</button>
      </form>
    </div>
  );
}