(function(){
'use strict';
angular.module('creditCardApp').service('DashboardAggregationService',['CreditCardDataFactory','TransactionProcessingService','$q',function(CreditCardDataFactory,TransactionProcessingService,$q){
this.getKPIs=function(){
var deferred=$q.defer();
$q.all({
cards:CreditCardDataFactory.getAllCards(),
monthlySpend:TransactionProcessingService.getMonthlySpend(),
outstanding:TransactionProcessingService.getOutstandingAmount()
}).then(function(results){
var cards=results.cards||[];
var totalCreditLimit=0;
var totalAvailableCredit=0;
var totalOutstanding=0;
cards.forEach(function(card){
totalCreditLimit+=card.creditLimit||0;
totalAvailableCredit+=card.availableCredit||0;
totalOutstanding+=card.outstandingAmount||0;
});
var kpiData={
monthlySpend:results.monthlySpend.total||0,
totalCreditLimit:totalCreditLimit,
totalAvailableCredit:totalAvailableCredit,
totalOutstanding:totalOutstanding,
lastUpdated:new Date(),
cards:cards
};
deferred.resolve(kpiData);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
}]);
})();