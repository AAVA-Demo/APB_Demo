(function(){
'use strict';
angular.module('creditCardApp').service('TransactionService',['$http','$q','AuthFactory',function($http,$q,AuthFactory){
var service=this;
var mockTransactions=[
{transactionId:'T001',cardId:'C001',amount:1200,category:'Food & Dining',merchantName:'Restaurant ABC',transactionDate:'2024-01-15T10:30:00Z',description:'Dinner',status:'Posted'},
{transactionId:'T002',cardId:'C001',amount:3500,category:'Fuel',merchantName:'Gas Station XYZ',transactionDate:'2024-01-18T08:15:00Z',description:'Fuel',status:'Posted'},
{transactionId:'T003',cardId:'C002',amount:8500,category:'Shopping',merchantName:'Mall Store',transactionDate:'2024-01-20T14:00:00Z',description:'Clothing',status:'Posted'},
{transactionId:'T004',cardId:'C002',amount:15000,category:'Travel',merchantName:'Airline',transactionDate:'2024-01-22T06:00:00Z',description:'Flight Tickets',status:'Posted'},
{transactionId:'T005',cardId:'C003',amount:2500,category:'Entertainment',merchantName:'Cinema',transactionDate:'2024-01-25T19:00:00Z',description:'Movie',status:'Posted'},
{transactionId:'T006',cardId:'C001',amount:1800,category:'Utilities',merchantName:'Electric Company',transactionDate:'2024-01-28T12:00:00Z',description:'Bill Payment',status:'Posted'},
{transactionId:'T007',cardId:'C003',amount:5000,category:'Healthcare',merchantName:'Hospital',transactionDate:'2024-01-30T09:00:00Z',description:'Medical',status:'Posted'},
{transactionId:'T008',cardId:'C002',amount:7500,category:'Education',merchantName:'University',transactionDate:'2024-02-01T11:00:00Z',description:'Tuition',status:'Posted'},
{transactionId:'T009',cardId:'C001',amount:950,category:'Miscellaneous',merchantName:'Store',transactionDate:'2024-02-03T15:30:00Z',description:'General',status:'Posted'}
];
service.getTransactions=function(){
var deferred=$q.defer();
var token=AuthFactory.getSessionToken();
setTimeout(function(){
deferred.resolve(mockTransactions);
},600);
return deferred.promise;
};
}]);
})();