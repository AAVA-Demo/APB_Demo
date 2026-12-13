(function(){
'use strict';
angular.module('creditCardApp').factory('TransactionServiceFactory',['$http','$q','AuthService',function($http,$q,AuthService){
const mockTransactions=[{transactionId:'t1',cardId:'1',amount:1200,merchantName:'Restaurant ABC',category:'Food & Dining',transactionDate:new Date()},{transactionId:'t2',cardId:'1',amount:3500,merchantName:'Gas Station',category:'Fuel',transactionDate:new Date()},{transactionId:'t3',cardId:'2',amount:3300,merchantName:'Shopping Mall',category:'Shopping',transactionDate:new Date()}];
return{getTransactionsByCard:function(cardId){
const deferred=$q.defer();
setTimeout(function(){
const filtered=mockTransactions.filter(function(txn){return txn.cardId===cardId;});
deferred.resolve(filtered);
},500);
return deferred.promise;
}};
}]);
})();