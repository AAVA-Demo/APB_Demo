(function(){
'use strict';
angular.module('creditCardModule').factory('CreditCard',[function(){
class CreditCard{
constructor(data){
this.cardId=data.cardId||'';
this.cardNumber=data.cardNumber||'';
this.cardHolderName=data.cardHolderName||'';
this.bankName=data.bankName||'';
this.cardType=data.cardType||'';
this.totalCreditLimit=data.totalCreditLimit||0;
this.availableCredit=data.availableCredit||0;
this.outstandingAmount=data.outstandingAmount||0;
this.monthlySpend=data.monthlySpend||0;
this.status=data.status||'Active';
this.expiryDate=data.expiryDate?new Date(data.expiryDate):null;
this.lastSyncTime=data.lastSyncTime?new Date(data.lastSyncTime):new Date();
}
}
return CreditCard;
}]);
angular.module('creditCardModule').factory('CardSpendTrend',[function(){
class CardSpendTrend{
constructor(data){
this.cardId=data.cardId||'';
this.month=data.month||'';
this.totalSpend=data.totalSpend||0;
this.transactionCount=data.transactionCount||0;
}
}
return CardSpendTrend;
}]);
})();