import React from 'react'
import {BrowserRouter,Routes,Route} from 'react-router-dom';
import InputField from './Test2/InputField';
import Header from './Test2/Header';
import Dashboard from './Test2/Dashboard';
import Estimatepage from './Test2/Estimatepage';
import Communicationspage from './Test2/Communicationspage';
import FileRoompage from './Test2/FileRoompage';
import Customerspage from './Test2/Customerspage';
import './Test2/Test2.css'
import Compo from './Test2/Compo';
import Loginpage from './Test2/Loginpage';
import CreateCustomer from './Test2/CreateCustomer';
import ChangePassword from './Test2/ChangePassword';
import Equipment from './Test2/Equipment';
import WorkorderFlow from './Test2/WorkorderFlow';
import Librarypage from './Test2/Librarypage';
import HomePageLogo from './Test2/HomePageLogo';


const App = () => {
  // sessionStorage.setItem("name",JSON.stringify([1,2,3]))
  return (


    <>
    <BrowserRouter>
      

    <Routes>

      <Route path='/' element={<Loginpage />} />
      <Route path='/HomePage' element={<Header />} /> 
      <Route path='/About' element={<HomePageLogo />}/>

      <Route path='/inputField' element={<InputField />} />
      <Route path='/Dashboard'  element={<Dashboard />} />
      <Route path= '/WorkOrderpage' element={<Compo />} />
      <Route path='/Estimatespage'  element={<Estimatepage />} />
      <Route path='/Communicationspage' element={<Communicationspage />} />
      <Route path='/FileRoompage' element={<FileRoompage />} />
      <Route path='/Customerspage' element={<Customerspage />} />
      <Route path='/createCustomerpage' element = {<CreateCustomer />} />
      <Route path='/changePassword' element ={<ChangePassword />} />
      <Route path='/Equipmentpage' element ={<Equipment />} />
      <Route path='/WorkOrderflow' element ={<WorkorderFlow />} />
      <Route path='/Librarypage' element ={<Librarypage />} />
    </Routes>
    </BrowserRouter>
    </>
  )
}

export default App



// import React from 'react'
// // import RTKtodo from './Reduxtodo/RTKTodo/RTKtodo'
// import ReduxTodoList from './Reduxtodo/reduxTodoList'
// // import RTKCounter from './ReduxToolkit/RTKCounter'
// import Form from './Redux/Form'
// import Account from './Redux/Account'

// import './Redux/Store' ;
// import Todo from './todotask/todoRedux/Todo'
// import GetApi from './Redux/GetApi'

// import TodoApp from 




// const App = () => {
//   return (
//     <>
//     <div>
//       <h3>ReduxToolkitExample</h3>
//       {/* <Form />
//       <Account /> */}
//       {/* <GetApi /> */}
//       <ReduxTodoList />
//      {/* <RTKtodo /> */}

//     </div>
//     </>
//   )
// }

// export default App

 