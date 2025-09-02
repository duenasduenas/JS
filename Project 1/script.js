const orders = []
function shoppingList(){
    const ordersLi = document.createElement('div')
    const customerName = document.createTextNode(`Name: ` + prompt("Enter Customer Name"))

    const ordersPara = document.createElement('p')
    const customerOrder = document.createTextNode(`Ordered: `+ prompt("Enter Order").toLowerCase())

    // orders Error handling 
    if(customerOrder.textContent !== 'Ordered: pizza' && customerOrder.textContent !== 'Ordered: burgers' && customerOrder.textContent !== 'Ordered: fries' ){
        alert('INVALID ORDER')
        return
    }

    ordersPara.appendChild(customerOrder)
   
    ordersLi.appendChild(customerName)
    ordersLi.appendChild(ordersPara)
    orders.push(ordersLi)
    

    // delete button
    const dltBtn = document.createElement('button')
    dltBtn.textContent = `Delete`
    dltBtn.onclick = function(){
        const index = orders.indexOf(ordersLi)
        if(index > -1){
            orders.splice(index,1)
        }
        orderCountElement.textContent = `Total Orders: ${orders.length}`
        ordersLi.remove()
    }

    ordersLi.appendChild(dltBtn)

    // pending button
    const pendingBtn = document.createElement('button')
    pendingBtn.textContent = `Pending`
    pendingBtn.onclick = function (){
        ordersLi.classList.toggle('pending')
    }

    ordersLi.appendChild(pendingBtn)

    const doneBtn = document.createElement('button')
    doneBtn.textContent = `Done`
    doneBtn.onclick = function (){
        ordersLi.classList.toggle('done')
    }

    ordersLi.appendChild(doneBtn)


    // length
    const orderCountElement = document.getElementById('orderCount')
    orderCountElement.textContent = `Total Orders: ${orders.length}`   

    
}

function  displayList(params) {
    const myShoppingList = document.getElementById('myList')
    orders.forEach(item => {
        myShoppingList.appendChild(item)
    });
    
}

function orderPosition() {
    const index = parseInt(prompt('Enter Valid Index (0-based)'));
    if (isNaN(index) || index < 0 || index >= orders.length) {
        alert('Invalid index entered.');
        return;
    }

    const foundOrder = orders.at(index);
    const positionElement = document.getElementById('position'); // Corrected I
        positionElement.appendChild(foundOrder);
    
}