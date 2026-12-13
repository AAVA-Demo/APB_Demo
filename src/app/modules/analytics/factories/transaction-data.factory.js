(function(){
'use strict';
angular.module('creditCardApp.analytics').factory('TransactionDataFactory',['$http','$q',function($http,$q){
const factory={};
const mockTransactions=[
{transactionId:'T001',cardId:'CC001',amount:45.50,date:new Date('2024-03-15'),merchant:'Restaurant ABC',category:'',description:'Dinner'},
{transactionId:'T002',cardId:'CC001',amount:65.00,date:new Date('2024-03-14'),merchant:'Gas Station',category:'',description:'Fuel'},
{transactionId:'T003',cardId:'CC002',amount:120.00,date:new Date('2024-03-13'),merchant:'Shopping Mall',category:'',description:'Clothing'},
{transactionId:'T004',cardId:'CC001',amount:200.00,date:new Date('2024-03-12'),merchant:'Airline',category:'',description:'Flight ticket'},
{transactionId:'T005',cardId:'CC002',amount:35.75,date:new Date('2024-03-11'),merchant:'Cinema',category:'',description:'Movie tickets'},
{transactionId:'T006',cardId:'CC003',amount:89.00,date:new Date('2024-03-10'),merchant:'Pharmacy',category:'',description:'Medicines'},
{transactionId:'T007',cardId:'CC001',amount:150.00,date:new Date('2024-02-28'),merchant:'Restaurant XYZ',category:'',description:'Dining'},
{transactionId:'T008',cardId:'CC002',amount:75.00,date:new Date('2024-02-25'),merchant:'Utility Company',category:'',description:'Electric bill'},
{transactionId:'T009',cardId:'CC001',amount:300.00,date:new Date('2024-02-20'),merchant:'Online Store',category:'',description:'Electronics'},
{transactionId:'T010',cardId:'CC002',amount:50.00,date:new Date('2024-01-15'),merchant:'Bookstore',category:'',description:'Books'}
];
factory.getTransactions=function(dateRange){
const deferred=$q.defer();
setTimeout(function(){
let filtered=mockTransactions;
if(dateRange&&dateRange.from){
filtered=filtered.filter(t=>new Date(t.date)>=new Date(dateRange.from));
}
if(dateRange&&dateRange.to){
filtered=filtered.filter(t=>new Date(t.date)<=new Date(dateRange.to));
}
deferred.resolve(filtered);
},250);
return deferred.promise;
};
return factory;
}]);
})();