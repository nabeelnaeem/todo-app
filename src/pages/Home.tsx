import TodoHeader from "../assets/components/TodoHeader";
import TodoInput from "../assets/components/TodoInput";

export default function Home() {
  return (
    <>
      <div className="w-full h-24 bg-linear-to-r from-purple-500 to-pink-500 flex items-center justify-center">
        <TodoHeader />
      </div>
      <div className="w-full h-screen bg-gray-100 flex items-start justify-center">
        <TodoInput />
      </div>
    </>
  );
}
