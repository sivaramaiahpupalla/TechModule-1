function InputSideBar({
  nameInput, handleNameInput,
  idInput, handleIdInput,
  customerInput, handleCustomerInput,
  onNameEnter, onIdEnter, onCustomerEnter
}) {
  return (
    <div>
      <section className="sidebar">
        <h2>Work Orders</h2>
        <label>Work Order Name</label>
        <input type="text" placeholder='🔍Name' value={nameInput} onChange={handleNameInput} onKeyDown={onNameEnter} />
        <label>WorkOrder Number</label>
        <input type="text" placeholder='🔍WorkOrderNumber' value={idInput}  onChange={handleIdInput} onKeyDown={onIdEnter}/>
        <label>Customers</label>
        <input type="text" placeholder='🔍 CustomerSection' value={customerInput} onChange={handleCustomerInput} onKeyDown={onCustomerEnter} />
        <label>City</label>
        <input type="text" placeholder="🔍City" />
        <label>Tags</label>
        <input type="text" placeholder="🔍Tags" />
        
      </section>
    </div>
  )
}
export default InputSideBar;
