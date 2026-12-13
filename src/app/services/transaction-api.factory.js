(function(){
'use strict';
angular.module('creditCardApp').factory('TransactionApiFactory',['$http','$q',function($http,$q){
const mockTransactions=[{transactionId:'T001',cardId:'CC001',cardName:'Visa Platinum',date:new Date('2024-01-15'),amount:2500,merchant:'Restaurant ABC',category:'Food & Dining',description:'Dinner',status:'posted'},{transactionId:'T002',cardId:'CC001',cardName:'Visa Platinum',date:new Date('2024-01-14'),amount:5000,merchant:'Gas Station XYZ',category:'Fuel',description:'Fuel',status:'posted'},{transactionId:'T003',cardId:'CC002',cardName:'Mastercard Gold',date:new Date('2024-01-13'),amount:15000,merchant:'Mall Store',category:'Shopping',description:'Clothing',status:'posted'},{transactionId:'T004',cardId:'CC002',cardName:'Mastercard Gold',date:new Date('2024-01-12'),amount:8000,merchant:'Airline',category:'Travel',description:'Flight ticket',status:'posted'},{transactionId:'T005',cardId:'CC003',cardName:'Amex Blue',date:new Date('2024-01-11'),amount:3000,merchant:'Cinema',category:'Entertainment',description:'Movie tickets',status:'posted'},{transactionId:'T006',cardId:'CC003',cardName:'Amex Blue',date:new Date('2024-01-10'),amount:2000,merchant:'Electric Company',category:'Utilities',description:'Electricity bill',status:'posted'},{transactionId:'T007',cardId:'CC001',cardName:'Visa Platinum',date:new Date('2024-01-09'),amount:5000,merchant:'Hospital',category:'Healthcare',description:'Medical checkup',status:'posted'},{transactionId:'T008',cardId:'CC002',cardName:'Mastercard Gold',date:new Date('2024-01-08'),amount:10000,merchant:'University',category:'Education',description:'Course fee',status:'posted'},{transactionId:'T009',cardId:'CC003',cardName:'Amex Blue',date:new Date('2024-01-07'),amount:1500,merchant:'Online Store',category:'Miscellaneous',description:'Misc items',status:'posted'},{transactionId:'T010',cardId:'CC001',cardName:'Visa Platinum',date:new Date('2023-12-20'),amount:4000,merchant:'Restaurant DEF',category:'Food & Dining',description:'Lunch',status:'posted'},{transactionId:'T011',cardId:'CC002',cardName:'Mastercard Gold',date:new Date('2023-12-18'),amount:3500,merchant:'Gas Station ABC',category:'Fuel',description:'Fuel',status:'posted'},{transactionId:'T012',cardId:'CC003',cardName:'Amex Blue',date:new Date('2023-12-15'),amount:12000,merchant:'Shopping Mall',category:'Shopping',description:'Electronics',status:'posted'}];
return{
fetchTransactions:function(page,pageSize){
const start=(page-1)*pageSize;
const end=start+pageSize;
const sorted=mockTransactions.sort((a,b)=>b.date-a.date);
const paginated=sorted.slice(start,end);
return $q.resolve({transactions:paginated,totalCount:mockTransactions.length,page:page,pageSize:pageSize,hasMore:end<mockTransactions.length});
},
fetchTransactionDetail:function(id){
const transaction=mockTransactions.find(t=>t.transactionId===id);
return transaction?$q.resolve(transaction):$q.reject('Transaction not found');
},
fetchCategorizedTransactions:function(){
return $q.resolve(mockTransactions);
}
};
}]);
})();