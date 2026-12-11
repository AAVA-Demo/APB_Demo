(function(){
'use strict';
angular.module('dashboard').service('KpiAggregationService',['ApiService','$q',function(ApiService,$q){
this.getKpiData=function(){
var deferred=$q.defer();
ApiService.get('/cards/summary').then(function(cardSummaries){
var kpiData={
monthlySpend:0,
totalCreditLimit:0,
availableCredit:0,
outstandingAmount:0,
lastRefreshed:new Date()
};
if(cardSummaries&&cardSummaries.length>0){
cardSummaries.forEach(function(card){
kpiData.monthlySpend+=card.currentMonthSpend||0;
kpiData.totalCreditLimit+=card.creditLimit||0;
kpiData.availableCredit+=card.availableCredit||0;
kpiData.outstandingAmount+=card.outstandingBalance||0;
});
}
deferred.resolve(kpiData);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
}]);
})();