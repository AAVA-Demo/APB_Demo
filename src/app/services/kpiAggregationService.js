(function(){
'use strict';
angular.module('creditCardApp').service('kpiAggregationService',['creditCardService','$q',function(creditCardService,$q){
const self=this;
self.getAggregatedKPIs=function(userId){
const deferred=$q.defer();
creditCardService.getAllCreditCards(userId).then(function(cards){
const kpis={totalCreditLimit:0,totalAvailableCredit:0,totalOutstandingAmount:0,totalMonthlySpend:0,cardCount:cards.length};
cards.forEach(function(card){
kpis.totalCreditLimit+=card.creditLimit||0;
kpis.totalAvailableCredit+=card.availableCredit||0;
kpis.totalOutstandingAmount+=card.outstandingAmount||0;
kpis.totalMonthlySpend+=card.monthlySpend||0;
});
deferred.resolve({kpis:kpis,cards:cards});
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
}]);
})();