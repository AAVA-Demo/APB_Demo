(function(){
'use strict';
angular.module('creditCardApp').service('KpiAggregationService',['$q',function($q){
var service=this;
service.calculateKPIs=function(cards){
var deferred=$q.defer();
try{
if(!cards||!Array.isArray(cards)){
deferred.reject('Invalid cards data');
return deferred.promise;
}
var kpis={
totalMonthlySpend:0,
totalCreditLimit:0,
totalAvailableCredit:0,
totalOutstandingAmount:0,
cardCount:cards.length
};
cards.forEach(function(card){
kpis.totalMonthlySpend+=(card.monthlySpend||0);
kpis.totalCreditLimit+=(card.creditLimit||0);
kpis.totalAvailableCredit+=(card.availableCredit||0);
kpis.totalOutstandingAmount+=(card.outstandingAmount||0);
});
deferred.resolve(kpis);
}catch(error){
deferred.reject(error);
}
return deferred.promise;
};
}]);
})();