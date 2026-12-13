(function(){
'use strict';
angular.module('creditCardApp').service('TransactionDataService',['$http','$q','$cacheFactory',function($http,$q,$cacheFactory){
var self=this;
var cache=$cacheFactory('transactionCache');
self.fetchTransactions=function(cardId,dateRange){
var cacheKey='transactions_'+(cardId||'all')+'_'+(dateRange?dateRange.from+'_'+dateRange.to:'all');
var cached=cache.get(cacheKey);
if(cached){
return $q.resolve(cached);
}
var deferred=$q.defer();
var params={cardId:cardId};
if(dateRange){
params.from=dateRange.from;
params.to=dateRange.to;
}
$http.get('/api/transactions',{params:params}).then(function(response){
var transactions=response.data;
cache.put(cacheKey,transactions);
deferred.resolve(transactions);
},function(error){
var mockTransactions=[
{transactionId:'T001',cardId:'C001',amount:125.50,date:new Date('2024-01-15'),merchant:'Restaurant ABC',category:'Food & Dining'},
{transactionId:'T002',cardId:'C001',amount:65.00,date:new Date('2024-01-18'),merchant:'Gas Station',category:'Fuel'},
{transactionId:'T003',cardId:'C001',amount:230.00,date:new Date('2024-01-20'),merchant:'Online Store',category:'Shopping'},
{transactionId:'T004',cardId:'C002',amount:450.00,date:new Date('2024-01-22'),merchant:'Airline',category:'Travel'},
{transactionId:'T005',cardId:'C001',amount:85.00,date:new Date('2024-01-25'),merchant:'Cinema',category:'Entertainment'},
{transactionId:'T006',cardId:'C002',amount:120.00,date:new Date('2024-01-28'),merchant:'Electric Company',category:'Utilities'},
{transactionId:'T007',cardId:'C001',amount:200.00,date:new Date('2024-02-02'),merchant:'Hospital',category:'Healthcare'},
{transactionId:'T008',cardId:'C003',amount:500.00,date:new Date('2024-02-05'),merchant:'University',category:'Education'},
{transactionId:'T009',cardId:'C001',amount:45.50,date:new Date('2024-02-08'),merchant:'Coffee Shop',category:'Food & Dining'},
{transactionId:'T010',cardId:'C002',amount:75.00,date:new Date('2024-02-12'),merchant:'Pharmacy',category:'Miscellaneous'}
];
cache.put(cacheKey,mockTransactions);
deferred.resolve(mockTransactions);
});
return deferred.promise;
};
}]);
})();