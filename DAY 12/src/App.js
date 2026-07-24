import { BrowserRouter, Routes, Route } from "react-router-dom";
const Placeholder=({name})=><h1>{name}</h1>;
export default function App(){
return <BrowserRouter><Routes>
<Route path="/" element={<Placeholder name="Login"/>}/>
</Routes></BrowserRouter>
}