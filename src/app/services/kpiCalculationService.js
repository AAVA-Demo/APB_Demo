(function(){
'use strict';
angular.module('creditCardApp').service('KpiCalculationService',['CreditCardDataFactory','$q',function(CreditCardDataFactory,$q){
this.getKpis=function(){
var deferred=$q.defer();
CreditCardDataFactory.fetchAllCards().then(function(cards){
var kpiData={
totalMonthlySpend:0,
totalCreditLimit:0,
totalAvailableCredit:0,
totalOutstanding:0,
cardCount:cards.length,
lastRefreshed:new Date()
};
cards.forEach(function(card){
kpiData.totalMonthlySpend+=card.monthlySpend||0;
kpiData.totalCreditLimit+=card.creditLimit||0;
kpiData.totalAvailableCredit+=card.availableCredit||0;
kpiData.totalOutstanding+=card.outstandingAmount||card.currentBalance||0;
});
deferred.resolve(kpiData);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
}]);
})();