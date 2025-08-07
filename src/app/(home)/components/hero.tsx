'use client';

import { useForm } from '@tanstack/react-form';
import { useState } from 'react';
import * as v from 'valibot';
import { ThanksDialog } from './thanks-dialog';

const formSchema = v.object({
  email: v.pipe(v.string(), v.email('Please enter a valid email address.')),
});

export const Hero = () => {
  return (
    <section className="relative flex flex-col px-11">
      <section className="flex flex-col gap-4 pb-[155px]">
        <p className="text-center text-2xl text-[#636363]">
          Veltrix Global LTD
        </p>
        <h1 className="text-center text-[54px] font-bold text-[#43C7FF] uppercase">
          Veltrix Digital is almost here!
        </h1>
        <h2 className="text-center text-xl text-[#FFF]">
          We&apos;re building something powerful and results-driven for your
          brand.
        </h2>
      </section>
      <Form />
    </section>
  );
};

const Form = () => {
  const [isOpen, setIsOpen] = useState(false);

  const { Field, Subscribe, handleSubmit } = useForm({
    defaultValues: {
      email: '',
    },
    validators: {
      onBlur: formSchema,
    },
    onSubmit: data => {
      console.log(data.value);
      setIsOpen(true);
    },
  });

  return (
    <form
      className="absolute top-52 flex w-[93%] flex-col gap-6 rounded-sm bg-white p-6"
      onSubmit={e => {
        e.preventDefault();
        e.stopPropagation();
        handleSubmit().catch(console.error);
      }}
    >
      <p className="text-center text-[22px] leading-[128%] font-bold text-[#252525]">
        Be the first to know when we go live — and get early <br /> access to
        tailored digital solutions for your business:
      </p>
      <div className="mx-auto flex items-center gap-3">
        <Field name="email">
          {({ name, state, handleBlur, handleChange }) => (
            <div className="relative flex flex-col">
              <input
                name={name}
                value={String(state.value)}
                onBlur={handleBlur}
                onChange={e => handleChange(e.target.value)}
                type="text"
                placeholder="Share your email:"
                className="w-[517px] rounded-sm border border-[#E9E9E9] px-5 py-[18px] text-base text-[#636363] focus:outline-none"
              />
              <span className="absolute -bottom-5 text-sm text-[#FF163D]">
                {state.meta.errors.map(err => err?.message).join(', ')}
              </span>
            </div>
          )}
        </Field>
        <Subscribe selector={state => [state.canSubmit, state.isSubmitting]}>
          {([canSubmit, isSubmitting]) => (
            <button
              type="submit"
              disabled={!canSubmit}
              className="w-[145px] cursor-pointer rounded-sm bg-[#0C0C0C] px-3 py-[18px] font-medium text-white"
            >
              {isSubmitting ? 'Sending...' : 'Notify me!'}
            </button>
          )}
        </Subscribe>
      </div>
      <ThanksDialog isOpen={isOpen} setIsOpen={setIsOpen} />
    </form>
  );
};
