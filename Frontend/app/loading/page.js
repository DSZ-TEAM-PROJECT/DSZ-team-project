import Loader from "../../components/Loader";

export const metadata = { title: "Loading · UniPrep AI" };

export default function Page({ searchParams }) {
  const nextPath = searchParams?.destination === "landing" ? "/" : "/explore";
  return <Loader nextPath={nextPath} />;
}
