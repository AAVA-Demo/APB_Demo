(function(){
'use strict';
function CreditCard(data){
this.cardId=data.cardId;
this.cardNumber=data.cardNumber;
this.cardType=data.cardType;
this.cardHolderName=data.cardHolderName;
this.creditLimit=data.creditLimit;
this.availableBalance=data.availableBalance;
this.outstandingAmount=data.outstandingAmount;
this.expiryDate=data.expiryDate;
this.isActive=data.isActive;
}
CreditCard.prototype.getMaskedCardNumber=function(){
return'**** **** **** '+this.cardNumber.slice(-4);
};
if(typeof module!=='undefined'&&module.exports){
module.exports=CreditCard;
}
})();