export default function Container({ children }) {
  return (
    <div className="mx-auto w-[96%] max-w-[1700px]">
      {children}
    </div>
  );
}