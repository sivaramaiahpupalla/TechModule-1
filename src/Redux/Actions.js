export function deposit(amount) {
    return {type:'deposit',payload:amount}
}

export function withdraw(amount) {
    return {type:'withdraw',payload:amount}
}

export function reset() {
    return {type:'reset'}
}

export function fullName(fullname){
    return {type:'Nameupdate',payload:fullname}
}

export function MobileNumber(mobilenumber) {
    return {type:'mobileUpdate',payload:mobilenumber}
}

// Transactions

// export function Add(){
//     return {type:'AddTransaction',payload:transaction}
// }