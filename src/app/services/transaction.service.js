(function(){
'use strict';
angular.module('creditCardApp').service('TransactionService',['TransactionDataFactory','$q',function(TransactionDataFactory,$q){
var self=this;
self.getMonthlyTransactions=function(){
return TransactionDataFactory.getMonthlyTransactions();
};
self.getTransactionsByDateRange=function(userId,startDate,endDate){
return TransactionDataFactory.getTransactions(userId,startDate,endDate);
};
}]);
})();