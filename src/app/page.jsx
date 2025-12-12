import Navbar from "./components/Navbar";
import { ThemeToggle } from "./components/ThemeToggle";

export default function Home() {
  return (
    <div className="border p-4  m-4 rounded-lg">
      <Navbar />
      <ThemeToggle />
      <p className="text-3xl font-bold underline">Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam saepe veniam animi dicta maiores recusandae. Vitae alias laudantium voluptatibus voluptatem facere, facilis provident dicta temporibus impedit doloribus eveniet non distinctio?</p>
    </div>
  );
}
