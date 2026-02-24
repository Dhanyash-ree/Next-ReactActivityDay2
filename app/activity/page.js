"use client" 
import React from "react"; 
import Header from "./components/Header";
import Greeting from "./components/Greeting";
import PriceTag from "./components/PriceTag";
import  UserStatus from "./components/UserStatus";
import Button from "./components/Button";
import ProductCard from "./components/ProductCard";
import UserList from "./components/UserList";
import Counter from "./components/Counter";
import Child from "./components/Child";
import Card from "./components/Card";
import ProfileCard from "./components/ProfileCard";
import Box from "./components/Box";
import Layout from "./components/Layout";
import Sidebar from "./components/Sidebar";
import MainContent from "./components/MainContent";


import Table from "./components/Table";

 const handleClick = () => {
    alert("Button clicked");
    console.log("Button  clicked!");
  };
export default function Activity() {

     const users = ["John", "Jane", "Alice"];
 
    return (
         <Layout>
               <Sidebar />
                 <MainContent>
                     <h2>Main Content Area</h2>
        <p>This is inside MainContent</p>

        <div>
           
            {/* <h1 className="text-3xl font-bold underline">Hello!Welcome to Activity Page</h1>  */}
            <Header title="Dashboard" />
            <Greeting name="John" age={25} />
            <PriceTag price={100} currency="USD" />
            <UserStatus isLoggedIn={true} />
            <Button label="Click Me" onClick={handleClick} />
            <ProductCard name="Laptop" price={999} inStock={true} />
            <ProductCard name="Smartphone" price={599} inStock={false} />
            <UserList users={users} />
            <Counter initialValue={5} />    
            <Child handleClick={handleClick}/>

            <Card>
                  <h2>Title</h2>
                  <p>Description inside Card</p>
            </Card>
            <ProfileCard
  name="John"
  image="https://via.placeholder.com/100"
  role="Developer"
  isOnline={true}
/>
            <Box color="blue" size="150px" />
             <Table
                  data={[
                 { name: "John", age: 25 },
                 { name: "Jane", age: 30 }
                ]}
                />
            
        </div>
           </MainContent>
        </Layout>
    )
}