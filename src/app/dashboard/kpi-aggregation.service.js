(function(){
'use strict';
angular.module('dashboardModule').service('KPIAggregationService',['CreditCardFactory','TransactionFactory','MetricsCalculatorService','$q',function(CreditCardFactory,TransactionFactory,MetricsCalculatorService,$q){
var self=this;
self.fetchKPIs=function(userId){
var deferred=$q.defer();
var promises={
cards:CreditCardFactory.getCards({userId:userId}).$promise,
transactions:TransactionFactory.getMonthlySpend({userId:userId}).$promise
};
$q.all(promises).then(function(results){
var cards=results.cards||[];
var transactions=results.transactions||{};
var kpiData={
userId:userId,
monthlySpend:transactions.totalSpend||0,
totalCreditLimit:MetricsCalculatorService.calculateTotalLimit(cards),
availableCredit:MetricsCalculatorService.calculateAvailableCredit(cards),
outstandingAmount:MetricsCalculatorService.calculateOutstanding(cards),
lastRefreshed:new Date(),
cardCount:cards.length
};
deferred.resolve(kpiData);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
}]);
})();