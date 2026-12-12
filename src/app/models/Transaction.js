(function(){
'use strict';
angular.module('creditCardApp').factory('Transaction',[function(){
function Transaction(data){
this.transactionId=data.transactionId||'';
this.cardId=data.cardId||'';
this.amount=data.amount||0;
this.transactionDate=data.transactionDate||new Date();
this.merchant=data.merchant||'';
this.category=data.category||'Miscellaneous';
this.description=data.description||'';
this.transactionType=data.transactionType||'Debit';
}
return Transaction;
}]);
})();