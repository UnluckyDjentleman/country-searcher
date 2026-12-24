import Link from "next/link";

export default function Header(){
    return(
        <header className="">
            <Link href={"#"}>List All</Link>
            <Link href={"#"}>Get A Random Country</Link>
        </header>
    )
}