(function(){
'use strict';
angular.module('creditCardApp').factory('CardModel',[function(){
function Card(data){
this.cardId=data.cardId||'';
this.cardNumber=data.cardNumber||'';
this.cardHolderName=data.cardHolderName||'';
this.cardType=data.cardType||'';
this.issuer=data.issuer||'';
this.creditLimit=data.creditLimit||0;
this.availableCredit=data.availableCredit||0;
this.currentBalance=data.currentBalance||0;
this.outstandingAmount=data.outstandingAmount||0;
this.monthlySpend=data.monthlySpend||0;
this.lastTransactionDate=data.lastTransactionDate?new Date(data.lastTransactionDate):new Date();
this.status=data.status||'Active';
}
Card.prototype.getMaskedNumber=function(){
if(this.cardNumber&&this.cardNumber.length>=4){
return'****'+this.cardNumber.slice(-4);
}
return'****';
};
Card.prototype.getUtilizationRate=function(){
if(this.creditLimit>0){
return((this.currentBalance/this.creditLimit)*100).toFixed(2);
}
return 0;
};
return Card;
}]);
})();