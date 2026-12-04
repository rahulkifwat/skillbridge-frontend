import EnglishSubNav from "@/components/english/EnglishSubNav";

export default function EnglishLayout({ children }) {
  return (
    <>
      <EnglishSubNav />
      {children}
    </>
  );
}
