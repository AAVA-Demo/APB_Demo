(function(){
'use strict';
angular.module('creditCardApp').service('TransactionDataService',['$http','$q','$cacheFactory',function($http,$q,$cacheFactory){
var self=this;
var cache=$cacheFactory('transactionCache');
var mockTransactions=[{transactionId:'t1',cardId:'cc1',amount:150,date:new Date('2024-01-15'),merchant:'Restaurant ABC',category:'Food & Dining',description:'Dinner'},{transactionId:'t2',cardId:'cc1',amount:60,date:new Date('2024-01-16'),merchant:'Gas Station',category:'Fuel',description:'Fuel'},{transactionId:'t3',cardId:'cc2',amount:300,date:new Date('2024-01-17'),merchant:'Mall Store',category:'Shopping',description:'Clothes'},{transactionId:'t4',cardId:'cc2',amount:500,date:new Date('2024-01-18'),merchant:'Airline',category:'Travel',description:'Flight ticket'},{transactionId:'t5',cardId:'cc3',amount:100,date:new Date('2024-01-19'),merchant:'Cinema',category:'Entertainment',description:'Movie tickets'},{transactionId:'t6',cardId:'cc1',amount:80,date:new Date('2024-01-20'),merchant:'Electric Company',category:'Utilities',description:'Electricity bill'},{transactionId:'t7',cardId:'cc2',amount:200,date:new Date('2024-01-21'),merchant:'Hospital',category:'Healthcare',description:'Checkup'},{transactionId:'t8',cardId:'cc3',amount:150,date:new Date('2024-01-22'),merchant:'University',category:'Education',description:'Course fee'},{transactionId:'t9',cardId:'cc1',amount:50,date:new Date('2024-01-23'),merchant:'Other',category:'Miscellaneous',description:'Misc'},{transactionId:'t10',cardId:'cc2',amount:120,date:new Date('2024-02-10'),merchant:'Restaurant XYZ',category:'Food & Dining',description:'Lunch'},{transactionId:'t11',cardId:'cc3',amount:70,date:new Date('2024-02-12'),merchant:'Gas Station',category:'Fuel',description:'Fuel'},{transactionId:'t12',cardId:'cc1',amount:250,date:new Date('2024-03-05'),merchant:'Electronics Store',category:'Shopping',description:'Gadget'}];
self.getTransactions=function(userId,dateRange){
var cacheKey='transactions_'+userId+(dateRange?'_'+dateRange.from+'_'+dateRange.to:'');
var cached=cache.get(cacheKey);
if(cached){return $q.resolve(cached);}
var deferred=$q.defer();
setTimeout(function(){
var result=angular.copy(mockTransactions);
if(dateRange&&dateRange.from&&dateRange.to){
result=result.filter(function(t){return t.date>=new Date(dateRange.from)&&t.date<=new Date(dateRange.to);});
}
cache.put(cacheKey,result);
deferred.resolve(result);
},300);
return deferred.promise;
};
self.getCardTransactions=function(cardId){
var deferred=$q.defer();
var filtered=mockTransactions.filter(function(t){return t.cardId===cardId;});
setTimeout(function(){deferred.resolve(angular.copy(filtered));},200);
return deferred.promise;
};
}]);
})();