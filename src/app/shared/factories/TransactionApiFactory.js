(function(){
'use strict';
angular.module('creditCardApp').factory('TransactionApiFactory',['$http','$q','AuthService',function($http,$q,AuthService){
const mockTransactions=[{transactionId:'t1',cardId:'1',amount:1200,transactionDate:new Date()},{transactionId:'t2',cardId:'1',amount:3500,transactionDate:new Date()},{transactionId:'t3',cardId:'2',amount:3300,transactionDate:new Date()}];
return{getMonthlyTransactions:function(){
const deferred=$q.defer();
setTimeout(function(){
deferred.resolve(mockTransactions);
},500);
return deferred.promise;
}};
}]);
})();