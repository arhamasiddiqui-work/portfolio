import Link from "next/link";

export default function Page() {
  return (
    <div className="padding">
      <p className="text-2xl">Arhama Portfolio</p>
      <p>Developer</p>

      <div className="padding">
        <div>
          <Link href={"/"}>Home</Link>
        </div>
        <div>
          <Link href={"/cards"}>Cards</Link>
        </div>
      </div>
    </div>
  );
}
