type FormErrorProps = {
  message: string;
};

export function FormError({ message }: FormErrorProps) {
  return (
    <p className="form-error" role="alert">
      {message}
    </p>
  );
}
