(function(){
'use strict';
angular.module('app.dashboard').service('KpiAggregationService',['$q','CreditCardDataFactory',function($q,CreditCardDataFactory){
const self=this;
self.getAggregatedKpis=function(){
const deferred=$q.defer();
CreditCardDataFactory.fetchAllCards().then(function(cards){
const kpis={
totalMonthlySpend:0,
totalCreditLimit:0,
totalAvailableCredit:0,
totalOutstanding:0,
cards:cards
};
cards.forEach(function(card){
kpis.totalMonthlySpend+=card.monthlySpend||0;
kpis.totalCreditLimit+=card.creditLimit||0;
kpis.totalAvailableCredit+=card.availableCredit||0;
kpis.totalOutstanding+=card.outstandingAmount||0;
});
deferred.resolve(kpis);
},function(err){
deferred.reject(err);
});
return deferred.promise;
};
}]);
})();