import Header from './Header'
import './Test2.css'
function Communications() {
  let data = null;
  try {
    data = JSON.parse(sessionStorage.getItem('Users'));
  } catch (e) {
    data = null;
  }
 
  return (
    <>
    <Header />
      <h1>This is Communications page</h1>
      <h3>Contact Info:</h3>
      {data ? (
        <ul>
          <li>Name: {data.name}</li>
          <li>Email: {data.email}</li>
          <li>Phone: {data.phone}</li>
          <li>Message: {data.message}</li>
        </ul>
      ) : (
        <p>Nocontact info provided.</p>
      )}
    </>
  );
}
 
export default Communications