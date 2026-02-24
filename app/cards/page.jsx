import React from "react";
import Link from "next/link";
import Image from "next/image";

export default function Card() {
    return (
    
        <div className="Crds" style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
              
                <div className="card" style={{ gap: "3px", margin: "10px", padding: "10px", border: "1px solid #5c22d8", borderRadius: "5px" }}>
                  <Image src="/User.png" alt="User Image" width={100} height={100} />
                  <h2 className="text-xl font-bold">Pruthvi</h2>
                  <h3 className="text-md">Contact : 9972304985</h3>
                  
                </div>
                <div className="card" style={{ gap: "3px", margin: "10px", padding: "10px", border: "1px solid #10e470", borderRadius: "5px" }}>
                  <Image src="/User.png" alt="User Image" width={100} height={100} />
                  <h2 className="text-xl font-bold">Keerthi</h2>
                  <h3 className="text-md">Contact : 9972304985</h3>
        
                </div>
                <div className="card" style={{ gap: "3px", margin: "10px", padding: "10px", border: "1px solid #aa09b5", borderRadius: "5px" }}>
                  <Image src="/User.png" alt="User Image" width={100} height={100} />
                  <h2 className="text-xl font-bold">Prpthi</h2>
                  <h3 className="text-md">Contact : 9972304985</h3>
        
                </div>
                <div className="card" style={{ gap: "3px", margin: "10px", padding: "10px", border: "1px solid #b10d0d", borderRadius: "5px" }}>
                  <Image src="/User.png" alt="User Image" width={100} height={100} />
                  <h2 className="text-xl font-bold">Shravya</h2>
                  <h3 className="text-md">Contact : 9972304985</h3>
        
                </div>
                <div className="card" style={{ gap: "3px", margin: "10px", padding: "10px", border: "1px solid #ded711", borderRadius: "5px" }} >
                  <Image src="/User.png" alt="User Image" width={100} height={100} />
                  <h2 className="text-xl font-bold">Sanvi</h2>
                  <h3 className="text-md">Contact : 9972404985</h3>
        
                </div>
                  <div className="card" style={{ gap: "3px", margin: "10px", padding: "10px", border: "1px solid #ded711", borderRadius: "5px" }} >
                  <Image src="/userboy.png" alt="User Image" width={100} height={100} />
                  <h2 className="text-xl font-bold">Pavan</h2>
                  <h3 className="text-md">Contact : 9972404985</h3>
        
                </div>
        
        </div>
    )
}