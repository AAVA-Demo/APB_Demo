(function(){
'use strict';
angular.module('multiCardModule').service('TransactionHistoryService',['$http','$q',function($http,$q){
this.getTransactions=function(cardId,page,pageSize){
var deferred=$q.defer();
page=page||1;
pageSize=pageSize||50;
var mockTransactions=[{transactionId:'T101',cardId:cardId,date:new Date('2024-01-15'),description:'Restaurant',merchantName:'Pizza Hut',amount:850,category:'Food & Dining',status:'Posted'},{transactionId:'T102',cardId:cardId,date:new Date('2024-01-14'),description:'Fuel',merchantName:'Shell',amount:1200,category:'Fuel',status:'Posted'},{transactionId:'T103',cardId:cardId,date:new Date('2024-01-13'),description:'Shopping',merchantName:'Amazon',amount:2500,category:'Shopping',status:'Posted'},{transactionId:'T104',cardId:cardId,date:new Date('2024-01-12'),description:'Movie Tickets',merchantName:'PVR',amount:600,category:'Entertainment',status:'Posted'},{transactionId:'T105',cardId:cardId,date:new Date('2024-01-11'),description:'Electricity Bill',merchantName:'BESCOM',amount:1500,category:'Utilities',status:'Posted'}];
var paginatedData={transactions:mockTransactions,currentPage:page,pageSize:pageSize,totalRecords:mockTransactions.length,totalPages:Math.ceil(mockTransactions.length/pageSize)};
deferred.resolve(paginatedData);
return deferred.promise;
};
}]);
})();