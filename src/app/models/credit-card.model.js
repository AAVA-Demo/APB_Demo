(function(){
'use strict';
window.CreditCard=class CreditCard{constructor(data={}){this.cardId=data.cardId||'';this.userId=data.userId||'';this.cardNumber=data.cardNumber||'';this.cardType=data.cardType||'';this.cardholderName=data.cardholderName||'';this.expiryDate=data.expiryDate||'';this.creditLimit=data.creditLimit||0;this.availableCredit=data.availableCredit||0;this.outstandingBalance=data.outstandingBalance||0;this.lastTransactionDate=data.lastTransactionDate?new Date(data.lastTransactionDate):null;this.isActive=data.isActive!==undefined?data.isActive:true;}};
})();