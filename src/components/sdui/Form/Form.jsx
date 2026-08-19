
import { useCallback } from "react"

import { useForm, FormProvider } from './Form.context'


export const Form = ({ children }) => {


  const form = useForm({
    initialValues: {
      ...children.map(({ props }) => props.data).reduce((acc, next) => {
        if (next.name) {
          return { ...acc, [next.name]: next.value }
        }

        return acc
      }, {})
    }
  })

  const onSubmit = useCallback((data) => {
    console.log({ formData: data })
  }, []);

  return (
    <FormProvider form={form}>
      <form onSubmit={form.onSubmit(onSubmit)}>
        {children}
      </form>
    </FormProvider>
  )
}
