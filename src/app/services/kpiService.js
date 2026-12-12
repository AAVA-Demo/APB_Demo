(function(){
'use strict';
angular.module('creditCardApp').service('KpiService',['CardDataApiFactory','$q',function(CardDataApiFactory,$q){
var self=this;
self.fetchKPIs=function(){
var deferred=$q.defer();
CardDataApiFactory.getAllCards().then(function(cards){
var kpis={
totalMonthlySpend:0,
totalCreditLimit:0,
totalAvailableCredit:0,
totalOutstanding:0,
utilizationRate:0,
lastUpdated:new Date()
};
cards.forEach(function(card){
kpis.totalMonthlySpend+=card.monthlySpend;
kpis.totalCreditLimit+=card.creditLimit;
kpis.totalAvailableCredit+=card.availableCredit;
kpis.totalOutstanding+=card.outstandingAmount;
});
if(kpis.totalCreditLimit>0){
kpis.utilizationRate=((kpis.totalOutstanding/kpis.totalCreditLimit)*100).toFixed(2);
}
deferred.resolve(kpis);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
}]);
})();