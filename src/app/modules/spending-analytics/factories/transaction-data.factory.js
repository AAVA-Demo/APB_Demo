(function(){
'use strict';
angular.module('spendingAnalyticsModule').factory('TransactionDataFactory',TransactionDataFactory);
TransactionDataFactory.$inject=['$http','$q','API_ENDPOINTS','AuthService'];
function TransactionDataFactory($http,$q,API_ENDPOINTS,AuthService){
const mockTransactions=[{transactionId:'t001',cardId:'cc001',amount:125.50,currency:'USD',category:'Food & Dining',merchantName:'Restaurant ABC',transactionDate:new Date('2024-01-15'),description:'Dinner',status:'posted'},{transactionId:'t002',cardId:'cc001',amount:50.00,currency:'USD',category:'Fuel',merchantName:'Shell Gas',transactionDate:new Date('2024-01-14'),description:'Gas',status:'posted'},{transactionId:'t003',cardId:'cc002',amount:299.99,currency:'USD',category:'Shopping',merchantName:'Amazon',transactionDate:new Date('2024-01-13'),description:'Electronics',status:'posted'},{transactionId:'t004',cardId:'cc003',amount:450.00,currency:'USD',category:'Travel',merchantName:'United Airlines',transactionDate:new Date('2024-01-12'),description:'Flight',status:'posted'},{transactionId:'t005',cardId:'cc001',amount:75.00,currency:'USD',category:'Entertainment',merchantName:'Cinema',transactionDate:new Date('2024-01-11'),description:'Movie',status:'posted'},{transactionId:'t006',cardId:'cc002',amount:120.00,currency:'USD',category:'Utilities',merchantName:'Electric Company',transactionDate:new Date('2024-01-10'),description:'Bill',status:'posted'},{transactionId:'t007',cardId:'cc003',amount:200.00,currency:'USD',category:'Healthcare',merchantName:'Medical Clinic',transactionDate:new Date('2024-01-09'),description:'Checkup',status:'posted'},{transactionId:'t008',cardId:'cc001',amount:350.00,currency:'USD',category:'Education',merchantName:'Online Course',transactionDate:new Date('2024-01-08'),description:'Course Fee',status:'posted'},{transactionId:'t009',cardId:'cc002',amount:85.50,currency:'USD',category:'Food & Dining',merchantName:'Cafe',transactionDate:new Date('2023-12-20'),description:'Lunch',status:'posted'},{transactionId:'t010',cardId:'cc003',amount:95.00,currency:'USD',category:'Miscellaneous',merchantName:'Store',transactionDate:new Date('2023-12-15'),description:'Misc',status:'posted'}];
return{fetchTransactions:function(userId,dateRange){
const deferred=$q.defer();
setTimeout(function(){
deferred.resolve(angular.copy(mockTransactions));
},300);
return deferred.promise;
}};
}
})();