// function must return single element
// <> </> : fragments can be used to group multiple elements
// component - any js function returns html directly
//  component can be called as html tag
// the tag must be closed
// component first character must be capital
import Login from "./components/Login";
import Products from "./components/Products";
import Products19 from "./components/Products19";

export default function App() {
  return <Login />;
}
