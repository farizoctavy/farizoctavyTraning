const Input = (props) => {
  const { type, placeholder, name } = props;
  return (
    <input
      type={type}
      className="text-sm border rounded-full w-full py-3 px-4 text-slate-700 placeholder:opacity-50"
      placeholder={placeholder}
      name={name}
    />
  );
};

export default Input;
