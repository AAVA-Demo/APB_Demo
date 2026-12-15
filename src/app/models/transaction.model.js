(function(){
'use strict';
angular.module('creditCardApp').factory('TransactionModel',[function(){
function TransactionModel(data){
this.transactionId=data.transactionId||'';
this.cardId=data.cardId||'';
this.amount=data.amount||0;
this.category=data.category||'Miscellaneous';
this.date=data.date?new Date(data.date):new Date();
this.description=data.description||'';
this.merchantName=data.merchantName||'';
}
return TransactionModel;
}]);
})();