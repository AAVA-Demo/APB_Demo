(function(){
'use strict';
angular.module('dashboardModule').service('AggregationService',['CreditCardDataFactory','$q',function(CreditCardDataFactory,$q){
var vm=this;
vm.getDashboardData=function(userId){
var deferred=$q.defer();
CreditCardDataFactory.fetchCreditCards(userId).then(function(cards){
var kpis={
totalCreditLimit:0,
totalAvailableCredit:0,
totalOutstanding:0,
totalMonthlySpend:0,
cardCount:cards.length
};
cards.forEach(function(card){
kpis.totalCreditLimit+=card.creditLimit||0;
kpis.totalAvailableCredit+=card.availableCredit||0;
kpis.totalOutstanding+=card.outstandingAmount||0;
kpis.totalMonthlySpend+=card.monthlySpend||0;
});
deferred.resolve({cards:cards,kpis:kpis});
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
}]);
})();