(function(){
'use strict';
angular.module('creditCardApp').factory('TransactionDataFactory',['$http','$q','AuthService',function($http,$q,AuthService){
const mockTransactions=[{transactionId:'t1',cardId:'1',amount:1200,merchantName:'Restaurant ABC',transactionDate:new Date(2024,0,15),description:'Dinner'},{transactionId:'t2',cardId:'1',amount:3500,merchantName:'Gas Station',transactionDate:new Date(2024,0,20),description:'Fuel'},{transactionId:'t3',cardId:'2',amount:8000,merchantName:'Shopping Mall',transactionDate:new Date(2024,1,5),description:'Shopping'},{transactionId:'t4',cardId:'1',amount:15000,merchantName:'Flight Booking',transactionDate:new Date(2024,1,10),description:'Travel'},{transactionId:'t5',cardId:'2',amount:500,merchantName:'Movie Theater',transactionDate:new Date(2024,1,14),description:'Entertainment'}];
return{getTransactions:function(dateRange){
const deferred=$q.defer();
setTimeout(function(){
deferred.resolve(mockTransactions);
},500);
return deferred.promise;
}};
}]);
})();