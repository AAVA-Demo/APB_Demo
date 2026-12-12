(function(){
'use strict';
angular.module('multiCardModule').factory('TransactionFactory',TransactionFactory);
TransactionFactory.$inject=['$http','$q','API_ENDPOINTS'];
function TransactionFactory($http,$q,API_ENDPOINTS){
const mockTransactions={'cc001':[{transactionId:'t001',cardId:'cc001',amount:125.50,category:'Food & Dining',merchantName:'Restaurant ABC',transactionDate:new Date('2024-01-15'),description:'Dinner',status:'posted'},{transactionId:'t002',cardId:'cc001',amount:50.00,category:'Fuel',merchantName:'Shell Gas',transactionDate:new Date('2024-01-14'),description:'Gas',status:'posted'}],'cc002':[{transactionId:'t003',cardId:'cc002',amount:299.99,category:'Shopping',merchantName:'Amazon',transactionDate:new Date('2024-01-13'),description:'Electronics',status:'posted'}],'cc003':[{transactionId:'t004',cardId:'cc003',amount:450.00,category:'Travel',merchantName:'United Airlines',transactionDate:new Date('2024-01-12'),description:'Flight',status:'posted'}]};
return{getCardTransactions:function(cardId){
const deferred=$q.defer();
setTimeout(function(){
deferred.resolve(angular.copy(mockTransactions[cardId]||[]));
},200);
return deferred.promise;
}};
}
})();