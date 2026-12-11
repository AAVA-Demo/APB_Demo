(function(){
'use strict';
angular.module('dashboardModule').service('DataAggregationService',['CardDataService','$q',function(CardDataService,$q){
const service=this;
service.aggregateCardData=function(){
const deferred=$q.defer();
CardDataService.fetchCardSummary().then(function(summaries){
const kpis={
monthlySpend:0,
totalCreditLimit:0,
availableCredit:0,
outstandingAmount:0
};
summaries.forEach(function(summary){
kpis.monthlySpend+=summary.monthlySpend;
kpis.totalCreditLimit+=summary.creditLimit;
kpis.availableCredit+=summary.availableCredit;
kpis.outstandingAmount+=summary.outstandingAmount;
});
deferred.resolve(kpis);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
}]);
})();