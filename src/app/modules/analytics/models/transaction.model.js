(function(){
'use strict';
angular.module('analyticsModule').factory('Transaction',[function(){
class Transaction{
constructor(data){
this.transactionId=data.transactionId||'';
this.cardId=data.cardId||'';
this.amount=data.amount||0;
this.currency=data.currency||'USD';
this.category=data.category||'Miscellaneous';
this.merchantName=data.merchantName||'';
this.transactionDate=data.transactionDate?new Date(data.transactionDate):new Date();
this.description=data.description||'';
this.status=data.status||'Posted';
}
}
return Transaction;
}]);
angular.module('analyticsModule').factory('CategorySpend',[function(){
class CategorySpend{
constructor(data){
this.category=data.category||'';
this.totalSpend=data.totalSpend||0;
this.transactionCount=data.transactionCount||0;
this.percentage=data.percentage||0;
}
}
return CategorySpend;
}]);
angular.module('analyticsModule').constant('SPENDING_CATEGORIES',['Food & Dining','Fuel','Shopping','Travel','Entertainment','Utilities','Healthcare','Education','Miscellaneous']);
})();