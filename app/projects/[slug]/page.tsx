import { notFound } from "next/navigation";
import { projects } from "../../../components/v5/data";
import { CaseStudy } from "../../../components/v5/Projects";
import { origin } from "../../path";
import { pageMetadata } from "../../seo";
export const dynamicParams=false;
export function generateStaticParams(){ return projects.map(({slug})=>({slug})) }
type Props={params:Promise<{slug:string}>}
async function findProject({params}:Props){
 const {slug}=await params;
 const project=projects.find(p=>p.slug===slug);
 if(!project)notFound();
 return project;
}
export async function generateMetadata(props:Props){
 const p=await findProject(props);
 return pageMetadata(p.title + ' | Rizki Sundara', p.context[0], new URL(`projects/${p.slug}/`, origin).href);
}
export default async function ProjectPage(props:Props){
 return <CaseStudy p={await findProject(props)}/>
}