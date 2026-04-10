import Link from "next/link";

const FooterLink = ({ text, linkText, href }: FooterLinkProps) => {
    return (
        <div className="text-center pt-8 border-t border-slate-100 mt-8">
            <p className="text-[12px] font-black uppercase tracking-widest text-slate-400">
                {text}{` `}
                <Link href={href} className="text-slate-950 hover:text-primary underline decoration-2 underline-offset-4 decoration-primary/20 hover:decoration-primary transition-all ml-2">
                    {linkText}
                </Link>
            </p>
        </div>
    )
}
export default FooterLink
