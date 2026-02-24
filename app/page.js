import Image from "next/image";
import Link from "next/link";
// import img from "./public/next.png";
export function UserData({name,role,skills,address,img}){
  return(
    <div>
     <div className="card" style={{ gap: "3px", margin: "10px", padding: "10px", border: "1px solid #1050e4", borderRadius: "5px" }}>
          <Image src={img} alt="User Image" width={100} height={100} />
          <h2 className="text-xl font-bold">{name}</h2>
          <h3 className="text-md">{role}</h3>
          <h3 className="text-md">{skills?.join(", ")}</h3>
          <h3 className="text-md">{address?.city} - {address?.state}</h3>

        </div>
    </div>
    
  )
}

export default function page() {
  return (
   <div>
      <h1 className="text-3xl font-bold underline">Hello!</h1> 
      <Image src="/next.png" alt="nextjs Logo" width={200} height={200} />
     <div className="links" style={{ display: "flex", gap: "20px", margin: "20px 0" }}>
<div><Link href="/about">About Page</Link></div>
<div><Link href="/contact"> Contact Page</Link></div>
<div><Link href="/cards"> Cards Page</Link></div>


<button style={{border:3}} >
  <Link href="/cards">Go to Cards Page</Link>
</button>

</div>
{/* //Cards Section */}
<div className="Crds" style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
      
        
          
          <UserData name="Pruthvi" role="Frontend Developer" skills={["HTML","CSS","JS"]} address={{city:"Manglore",state:"Karnataka"}} img="/User.png" />      
          <UserData name="Keerthi" role="Frontend Developer" skills={["HTML","CSS","JS"]} address={{city:"Manglore",state:"Karnataka"}} img="/User.png"/>
    
          <UserData name="Dhanyashree" role="Frontend Developer" skills={["HTML","CSS","JS"]} address={{city:"Manglore",state:"Karnataka"}} img="/User.png" />
      
         <UserData name="Pavan" role="Backend Developer" skills={["MongoDB","SQL","Java"]} address={{city:"Manglore",state:"Karnataka"}} img="/userboy.png" />
      
         <UserData name="Dhruv" role="Software Developer" skills={["Python","SQL","Java"]} address={{city:"Manglore",state:"Karnataka"}} img="/userboy.png" />

</div>   



{/* <div>
  <UserData name="Dhanyashree" />
  <UserData role="Frontend Developer" />
  <UserData skills={["HTML","CSS","JS"]}/> 
  <UserData address={{city:"Manglore",state:"Karnataka"}} />
</div> */}

   </div>
  );
}
