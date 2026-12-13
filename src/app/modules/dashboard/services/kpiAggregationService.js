(function(){
'use strict';
angular.module('creditCardDashboardModule').service('KPIAggregationService',['CreditCardService','TransactionService','CacheFactory','$q',function(CreditCardService,TransactionService,CacheFactory,$q){
this.getKPISummary=function(){
var cached=CacheFactory.get('kpiSummary');
if(cached){return $q.resolve(cached);}
var deferred=$q.defer();
$q.all([CreditCardService.getAllCards(),TransactionService.getMonthlyTransactions()]).then(function(results){
var cards=results[0];
var transactions=results[1];
var totalCreditLimit=0,totalAvailableCredit=0,totalOutstanding=0,monthlySpend=0;
cards.forEach(function(card){
totalCreditLimit+=card.creditLimit;
totalAvailableCredit+=card.availableCredit;
totalOutstanding+=card.outstandingAmount;
});
transactions.forEach(function(txn){
monthlySpend+=txn.amount;
});
var summary={monthlySpend:monthlySpend,totalCreditLimit:totalCreditLimit,totalAvailableCredit:totalAvailableCredit,totalOutstanding:totalOutstanding,cardCount:cards.length,lastUpdated:new Date()};
CacheFactory.put('kpiSummary',summary);
deferred.resolve(summary);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
}]);
})();