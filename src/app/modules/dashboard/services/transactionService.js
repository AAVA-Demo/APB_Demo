(function(){
'use strict';
angular.module('creditCardDashboardModule').service('TransactionService',['$http','$q',function($http,$q){
this.getMonthlyTransactions=function(){
var deferred=$q.defer();
var mockTransactions=[{transactionId:'T001',cardId:'CC001',amount:1500,date:new Date(),description:'Grocery Store',merchantName:'SuperMart',category:'Food & Dining'},{transactionId:'T002',cardId:'CC002',amount:2000,date:new Date(),description:'Fuel Station',merchantName:'Shell',category:'Fuel'},{transactionId:'T003',cardId:'CC003',amount:1000,date:new Date(),description:'Online Shopping',merchantName:'Amazon',category:'Shopping'}];
deferred.resolve(mockTransactions);
return deferred.promise;
};
}]);
})();