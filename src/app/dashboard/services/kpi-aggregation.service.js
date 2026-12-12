(function(){
'use strict';
angular.module('creditCardDashboard').service('KPIAggregationService',['$q','CreditCardDataFactory','TransactionProcessingService',function($q,CreditCardDataFactory,TransactionProcessingService){
const self=this;
self.getKPIs=function(){
const deferred=$q.defer();
const promises={
cards:CreditCardDataFactory.query().$promise,
transactions:TransactionProcessingService.getMonthlyTransactions()
};
$q.all(promises).then(function(results){
const cards=results.cards;
const monthlySpend=results.transactions.totalSpend;
const kpiData={
monthlySpend:monthlySpend,
totalCreditLimit:0,
totalAvailableCredit:0,
totalOutstanding:0,
lastUpdated:new Date()
};
cards.forEach(function(card){
kpiData.totalCreditLimit+=card.creditLimit||0;
kpiData.totalAvailableCredit+=card.availableCredit||0;
kpiData.totalOutstanding+=card.outstandingAmount||0;
});
deferred.resolve(kpiData);
}).catch(function(error){
deferred.reject(error);
});
return deferred.promise;
};
}]);
})();