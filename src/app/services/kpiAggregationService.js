(function(){
'use strict';
angular.module('creditCardApp').service('KpiAggregationService',['CreditCardDataFactory','$q',function(CreditCardDataFactory,$q){
this.getKpiSummary=function(){
var deferred=$q.defer();
CreditCardDataFactory.fetchAllCards().then(function(cards){
var summary={
totalMonthlySpend:0,
totalCreditLimit:0,
totalAvailableCredit:0,
totalOutstanding:0,
cardCount:cards.length,
utilizationRate:0,
lastRefreshed:new Date()
};
cards.forEach(function(card){
summary.totalMonthlySpend+=card.monthlySpend||0;
summary.totalCreditLimit+=card.creditLimit||0;
summary.totalAvailableCredit+=card.availableCredit||0;
summary.totalOutstanding+=card.outstandingAmount||card.currentBalance||0;
});
if(summary.totalCreditLimit>0){
summary.utilizationRate=((summary.totalCreditLimit-summary.totalAvailableCredit)/summary.totalCreditLimit*100).toFixed(2);
}
deferred.resolve(summary);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
}]);
})();