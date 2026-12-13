(function(){
'use strict';
angular.module('creditCardApp').factory('TransactionDataFactory',['$http','$q','API_ENDPOINTS',function($http,$q,API_ENDPOINTS){
var mockTransactions=[{transactionId:'T001',cardId:'CC001',amount:150.50,date:new Date('2024-01-15'),merchantName:'Starbucks',category:'Food & Dining',description:'Coffee'},{transactionId:'T002',cardId:'CC001',amount:65.00,date:new Date('2024-01-16'),merchantName:'Shell Gas',category:'Fuel',description:'Gas'},{transactionId:'T003',cardId:'CC002',amount:299.99,date:new Date('2024-01-17'),merchantName:'Amazon',category:'Shopping',description:'Electronics'},{transactionId:'T004',cardId:'CC002',amount:450.00,date:new Date('2024-01-18'),merchantName:'Delta Airlines',category:'Travel',description:'Flight ticket'},{transactionId:'T005',cardId:'CC003',amount:89.99,date:new Date('2024-01-19'),merchantName:'Netflix',category:'Entertainment',description:'Subscription'},{transactionId:'T006',cardId:'CC001',amount:120.00,date:new Date('2024-01-20'),merchantName:'Electric Company',category:'Utilities',description:'Bill payment'},{transactionId:'T007',cardId:'CC003',amount:200.00,date:new Date('2024-01-21'),merchantName:'City Hospital',category:'Healthcare',description:'Consultation'},{transactionId:'T008',cardId:'CC002',amount:500.00,date:new Date('2024-01-22'),merchantName:'University',category:'Education',description:'Course fee'},{transactionId:'T009',cardId:'CC001',amount:75.25,date:new Date('2024-01-23'),merchantName:'Walmart',category:'Miscellaneous',description:'Groceries'},{transactionId:'T010',cardId:'CC003',amount:180.00,date:new Date('2024-02-01'),merchantName:'Restaurant',category:'Food & Dining',description:'Dinner'},{transactionId:'T011',cardId:'CC002',amount:95.50,date:new Date('2024-02-02'),merchantName:'Gas Station',category:'Fuel',description:'Fuel'},{transactionId:'T012',cardId:'CC001',amount:350.00,date:new Date('2024-02-03'),merchantName:'Best Buy',category:'Shopping',description:'Laptop accessories'},{transactionId:'T013',cardId:'CC003',amount:600.00,date:new Date('2024-02-04'),merchantName:'Hilton Hotel',category:'Travel',description:'Hotel stay'},{transactionId:'T014',cardId:'CC002',amount:45.99,date:new Date('2024-02-05'),merchantName:'Spotify',category:'Entertainment',description:'Music subscription'},{transactionId:'T015',cardId:'CC001',amount:85.00,date:new Date('2024-02-06'),merchantName:'Water Company',category:'Utilities',description:'Water bill'}];
function getMonthlyTransactions(month){
var deferred=$q.defer();
setTimeout(function(){
var currentMonth=month||new Date().getMonth()+1;
var filtered=mockTransactions.filter(function(t){
return new Date(t.date).getMonth()+1===currentMonth;
});
deferred.resolve(angular.copy(filtered));
},300);
return deferred.promise;
}
function getTransactions(filters){
var deferred=$q.defer();
setTimeout(function(){
var result=angular.copy(mockTransactions);
if(filters&&filters.cardId){
result=result.filter(function(t){return t.cardId===filters.cardId;});
}
if(filters&&filters.dateRange){
var start=new Date(filters.dateRange.start);
var end=new Date(filters.dateRange.end);
result=result.filter(function(t){
var tDate=new Date(t.date);
return tDate>=start&&tDate<=end;
});
}
deferred.resolve(result);
},300);
return deferred.promise;
}
return{getMonthlyTransactions:getMonthlyTransactions,getTransactions:getTransactions};
}]);
})();