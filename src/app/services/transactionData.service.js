(function(){
'use strict';
angular.module('creditCardApp').service('TransactionDataService',['$http','$q',function($http,$q){
var vm=this;
vm.fetchTransactionHistory=function(period){
var deferred=$q.defer();
$http.get('/api/transactions?period='+period).then(function(response){
deferred.resolve(response.data);
},function(error){
var mockTransactions=[{transactionId:'T001',cardId:'C001',amount:150.50,category:'Food & Dining',date:new Date('2024-01-15'),description:'Restaurant'},{transactionId:'T002',cardId:'C001',amount:60.00,category:'Fuel',date:new Date('2024-01-18'),description:'Gas Station'},{transactionId:'T003',cardId:'C002',amount:250.00,category:'Shopping',date:new Date('2024-01-20'),description:'Electronics Store'},{transactionId:'T004',cardId:'C002',amount:500.00,category:'Travel',date:new Date('2024-01-25'),description:'Flight Booking'},{transactionId:'T005',cardId:'C003',amount:80.00,category:'Entertainment',date:new Date('2024-02-01'),description:'Movie Tickets'},{transactionId:'T006',cardId:'C001',amount:120.00,category:'Utilities',date:new Date('2024-02-05'),description:'Electric Bill'},{transactionId:'T007',cardId:'C002',amount:200.00,category:'Healthcare',date:new Date('2024-02-10'),description:'Medical Checkup'},{transactionId:'T008',cardId:'C003',amount:300.00,category:'Education',date:new Date('2024-02-15'),description:'Course Fee'},{transactionId:'T009',cardId:'C001',amount:50.00,category:'Miscellaneous',date:new Date('2024-02-20'),description:'Other Expenses'},{transactionId:'T010',cardId:'C002',amount:180.00,category:'Food & Dining',date:new Date('2024-03-01'),description:'Cafe'},{transactionId:'T011',cardId:'C003',amount:70.00,category:'Fuel',date:new Date('2024-03-05'),description:'Gas Station'},{transactionId:'T012',cardId:'C001',amount:400.00,category:'Shopping',date:new Date('2024-03-10'),description:'Clothing Store'}];
deferred.resolve(mockTransactions);
});
return deferred.promise;
};
}]);
})();