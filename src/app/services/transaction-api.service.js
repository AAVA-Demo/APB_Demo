(function(){
'use strict';
angular.module('creditCardApp').service('TransactionAPIService',['$http','$q','AuthService',function($http,$q,AuthService){
const self=this;
self.fetchTransactions=function(filters){
const deferred=$q.defer();
const headers={Authorization:'Bearer '+AuthService.getToken()};
setTimeout(()=>{
const mockTransactions=[
{transactionId:'T001',cardId:'CC001',amount:250,date:new Date('2024-01-15'),merchantName:'Restaurant ABC',category:'Food & Dining',description:'Dinner'},
{transactionId:'T002',cardId:'CC001',amount:80,date:new Date('2024-01-18'),merchantName:'Gas Station XYZ',category:'Fuel',description:'Fuel'},
{transactionId:'T003',cardId:'CC002',amount:150,date:new Date('2024-01-20'),merchantName:'Pharmacy',category:'Healthcare',description:'Medicine'},
{transactionId:'T004',cardId:'CC003',amount:1200,date:new Date('2024-01-22'),merchantName:'Airline',category:'Travel',description:'Flight ticket'},
{transactionId:'T005',cardId:'CC001',amount:500,date:new Date('2024-02-05'),merchantName:'Mall',category:'Shopping',description:'Clothes'},
{transactionId:'T006',cardId:'CC002',amount:200,date:new Date('2024-02-10'),merchantName:'Electric Co',category:'Utilities',description:'Electricity bill'},
{transactionId:'T007',cardId:'CC003',amount:300,date:new Date('2024-02-15'),merchantName:'Cinema',category:'Entertainment',description:'Movie tickets'},
{transactionId:'T008',cardId:'CC001',amount:1000,date:new Date('2024-03-01'),merchantName:'University',category:'Education',description:'Course fee'},
{transactionId:'T009',cardId:'CC002',amount:50,date:new Date('2024-03-05'),merchantName:'Coffee Shop',category:'Food & Dining',description:'Coffee'},
{transactionId:'T010',cardId:'CC003',amount:75,date:new Date('2024-03-10'),merchantName:'Misc Store',category:'Miscellaneous',description:'Various items'}
];
deferred.resolve({data:mockTransactions});
},400);
return deferred.promise;
};
}]);
})();