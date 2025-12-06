
/*
# Requirements:
    - Account balance
    - Transactions (Account statement)
    - Transfer
        - Add Money/ Transfer In (Credit)
        - Remove Money/ Transfer Out (Debit)
    - Mock Up: app.diagrams.net
    - 1,36 h


*/
const accountNumber= '10229453370'

const eyeBtn = document.getElementById('see-account-number')
const accountNoText = document.getElementById('account-no-text')
let accountNoVisible = false
    eyeBtn.addEventListener('click', () =>{
        eyeBtn.classList.toggle('fa-eye')
        eyeBtn.classList.toggle('fa-eye-slash')
        accountNoVisible = !accountNoVisible
        if (accountNoVisible) {
            accountNoText.innerText = accountNumber          
        } else {
            accountNoText.innerText = `********${accountNumber.slice(-3)}`
        }
        
    })

let balance = 120000

const transactionList = document.getElementById('transaction-list')

function deposit() {
    // Collect form data and reset
    const amountIn = document.getElementById('amount-in')
    const amountToDeposit = Number(amountIn.value) // transfer to a number. Then apply toFixed() to determine decimals after (see below).
    amountIn.value = '' // to clear the field, after entering the amount
    // Update balance
    balance += amountToDeposit
    document.getElementById('account-balance').innerText = `€${balance.toFixed(2)}`

    // Create element structure using DOM methods
    const listGroupItem = document.createElement('a')
    listGroupItem.classList.add('list-group-item', 'list-group-item-action')
    listGroupItem.href = '#'

    const topContainer = document.createElement('div')
    topContainer.classList.add('d-flex', 'w-100', 'justify-content-between')

    const h5 = document.createElement('h5')
    h5.classList.add('mb-1')
    h5.innerText = 'Deposit'

    const amount = document.createElement('div')
    amount.classList.add('fs-5', 'text-success')
    amount.innerText = `+€${amountToDeposit.toFixed(2)}`

    topContainer.append(h5, amount)

    const middlePart = document.createElement('p')
    middlePart.classList.add('mb-1')
    middlePart.innerText = 'CREDIT'

    const lastContainer = document.createElement('div')
    lastContainer.classList.add('d-flex', 'w-100', 'justify-content-between')

    const small1 = document.createElement('small')
    const now = new Date()
    small1.innerText = now.toLocaleString()      // Date constructor const date = new Date() + toLocaleDateString() / toLacelTimeString() / toLocaleString (you get both date and time)
    const small2 = document.createElement('small')
    small2.innerText = `Updated Balance: €${balance.toFixed(2)}`

    lastContainer.append(small1, small2)

    listGroupItem.append(topContainer, middlePart, lastContainer)
        // Put latest transaction at top
    const existingList = transactionList.innerHTML  // select the content that is there
    transactionList.innerHTML = ''                  // remove the content
    transactionList.append(listGroupItem)           // Put the new thing there
    transactionList.innerHTML += existingList       // add the content which was there previously (which was removed)

    // Show Altert
    document.getElementById('deposit-successfull').innerHTML = `
    <div class="alert alert-success alert-dismissible fade show mt-3" role="alert">
        Deposit successful!
        <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
    </div>
`
}

/*
<a href="#" class="list-group-item list-group-item-action" aria-current="true">
    <div class="d-flex w-100 justify-content-between">
        <h5 class="mb-1">ACH Transaction: Paul Müller</h5>
        <div class="fs-5 text-danger">-€15,850</div>
    </div>
    <p class="mb-1">DEBIT</p>
    <div class="d-flex w-100 justify-content-between">
            <small>22/11/2025 15:39:10</small>
            <small>Balance: €1,10,987.00</small>
    </div>
                                
</a>

*/

function sendMoney() {
    // Collect form data and reset
        //Wire
    const transferType = document.getElementById('transfer-type').value
        // Name
    const beneficiaryName = document.getElementById('beneficiary-name').value
        // Amount to transfer
    const amountToTransfer = Number(document.getElementById('amount-to-transfer').value) // transfer to a number. Then apply toFixed() to determine decimals after (see below).
        // Reset
    const sendMoneyForm = document.getElementById('send-money-form')
    sendMoneyForm.reset()
        // Update Balance
    balance -= amountToTransfer
    document.getElementById('account-balance').innerText = `€${balance.toFixed(2)}`

    // Create element structure using DOM methods
    const listGroupItem = document.createElement('a')
    listGroupItem.classList.add('list-group-item', 'list-group-item-action')
    listGroupItem.href = '#'

    const topContainer = document.createElement('div')
    topContainer.classList.add('d-flex', 'w-100', 'justify-content-between')

    const h5 = document.createElement('h5')
    h5.classList.add('mb-1')
    h5.innerText = `${transferType} Transfer: ${beneficiaryName}`

    const amount = document.createElement('div')
    amount.classList.add('fs-5', 'text-danger')
    amount.innerText = `-€${amountToTransfer.toFixed(2)}`

    topContainer.append(h5, amount)

    const middlePart = document.createElement('p')
    middlePart.classList.add('mb-1')
    middlePart.innerText = 'DEBIT'

    const lastContainer = document.createElement('div')
    lastContainer.classList.add('d-flex', 'w-100', 'justify-content-between')

    const small1 = document.createElement('small')
    const now = new Date()
    small1.innerText = now.toLocaleString()      // Date constructor const date = new Date() + toLocaleDateString() / toLacelTimeString() / toLocaleString (you get both date and time)
    const small2 = document.createElement('small')
    small2.innerText = `Updated Balance: €${balance}`

    lastContainer.append(small1, small2)

    listGroupItem.append(topContainer, middlePart, lastContainer)
     // Put latest transaction at top
    const existingList = transactionList.innerHTML  // select the content that is there
    transactionList.innerHTML = ''                  // remove the content
    transactionList.append(listGroupItem)           // Put the new thing there
    transactionList.innerHTML += existingList       // add the content which was there previously (which was removed)

    // Show Altert
    document.getElementById('transfer-successfull').innerHTML = `
    <div class="alert alert-success alert-dismissible fade show mt-3" role="alert">
        Transfer successful!
        <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
    </div>
`

   }

