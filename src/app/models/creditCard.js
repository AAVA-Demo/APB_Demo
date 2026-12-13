(function(){
'use strict';
class CreditCard{
constructor(data){
this.cardId=data.cardId||'';
this.cardNumber=data.cardNumber||'';
this.cardType=data.cardType||'';
this.cardHolderName=data.cardHolderName||'';
this.totalLimit=data.totalLimit||0;
this.availableCredit=data.availableCredit||0;
this.outstandingAmount=data.outstandingAmount||0;
this.monthlySpend=data.monthlySpend||0;
this.expiryDate=data.expiryDate||'';
this.status=data.status||'Active';
}
get utilizationRate(){
if(this.totalLimit===0)return 0;
return((this.totalLimit-this.availableCredit)/this.totalLimit*100).toFixed(2);
}
}
window.CreditCard=CreditCard;
})();