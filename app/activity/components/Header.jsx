//Static Header Component

// export default function Header() {
//     return (
//         <div>
//             <h1 className="text-3xl font-bold underline">Welcome to Code</h1>
//         </div>
//     )
// } 


// Dynamic Header Component with Props
export default function Header({title}) {
    return (
        <div>
            <h1 className="text-3xl font-bold underline">{title}</h1>
        </div>
    )
}