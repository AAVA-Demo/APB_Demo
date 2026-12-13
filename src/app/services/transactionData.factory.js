(function(){
'use strict';
angular.module('creditCardApp').factory('TransactionDataFactory',TransactionDataFactory);
TransactionDataFactory.$inject=['$http','$q','API_CONFIG'];
function TransactionDataFactory($http,$q,API_CONFIG){
var mockTransactions=[{transactionId:'T001',cardId:'CC001',amount:1200,category:'Food & Dining',date:new Date('2024-01-15'),description:'Restaurant',merchant:'Olive Garden',status:'Completed'},{transactionId:'T002',cardId:'CC001',amount:3500,category:'Shopping',date:new Date('2024-01-18'),description:'Electronics',merchant:'Best Buy',status:'Completed'},{transactionId:'T003',cardId:'CC002',amount:800,category:'Fuel',date:new Date('2024-01-20'),description:'Gas Station',merchant:'Shell',status:'Completed'},{transactionId:'T004',cardId:'CC002',amount:2000,category:'Travel',date:new Date('2024-01-22'),description:'Flight Booking',merchant:'Delta Airlines',status:'Completed'},{transactionId:'T005',cardId:'CC003',amount:5000,category:'Entertainment',date:new Date('2024-01-25'),description:'Concert Tickets',merchant:'Ticketmaster',status:'Completed'},{transactionId:'T006',cardId:'CC003',amount:1500,category:'Utilities',date:new Date('2024-01-28'),description:'Electric Bill',merchant:'Power Company',status:'Completed'},{transactionId:'T007',cardId:'CC001',amount:900,category:'Healthcare',date:new Date('2024-02-01'),description:'Pharmacy',merchant:'CVS',status:'Completed'},{transactionId:'T008',cardId:'CC002',amount:2500,category:'Education',date:new Date('2024-02-05'),description:'Online Course',merchant:'Coursera',status:'Completed'},{transactionId:'T009',cardId:'CC003',amount:600,category:'Miscellaneous',date:new Date('2024-02-10'),description:'Subscription',merchant:'Netflix',status:'Completed'},{transactionId:'T010',cardId:'CC001',amount:1800,category:'Food & Dining',date:new Date('2024-02-12'),description:'Grocery',merchant:'Whole Foods',status:'Completed'},{transactionId:'T011',cardId:'CC002',amount:4000,category:'Shopping',date:new Date('2024-02-15'),description:'Clothing',merchant:'Nordstrom',status:'Completed'},{transactionId:'T012',cardId:'CC003',amount:700,category:'Fuel',date:new Date('2024-02-18'),description:'Gas Station',merchant:'Chevron',status:'Completed'},{transactionId:'T013',cardId:'CC001',amount:3000,category:'Travel',date:new Date('2024-02-20'),description:'Hotel',merchant:'Marriott',status:'Completed'},{transactionId:'T014',cardId:'CC002',amount:1200,category:'Entertainment',date:new Date('2024-02-22'),description:'Movie Tickets',merchant:'AMC',status:'Completed'},{transactionId:'T015',cardId:'CC003',amount:2200,category:'Utilities',date:new Date('2024-02-25'),description:'Internet Bill',merchant:'Comcast',status:'Completed'}];
return{fetchTransactions:function(page,limit){
var deferred=$q.defer();
setTimeout(function(){
var start=(page-1)*limit;
var end=start+limit;
var paginatedData=mockTransactions.slice(start,end);
deferred.resolve({data:angular.copy(paginatedData),total:mockTransactions.length});
},300);
return deferred.promise;
}};
}
})();