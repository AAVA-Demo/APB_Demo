(function(){
'use strict';
angular.module('dashboardModule').service('KpiAggregationService',['DataAggregationService','$q',function(DataAggregationService,$q){
var vm=this;
vm.getKPIs=function(userId){
var deferred=$q.defer();
DataAggregationService.aggregateCardData(userId).then(function(aggregatedData){
var kpis={
monthlySpend:aggregatedData.monthlySpend||0,
totalCreditLimit:aggregatedData.totalCreditLimit||0,
availableCredit:aggregatedData.availableCredit||0,
outstandingAmount:aggregatedData.outstandingAmount||0,
lastUpdated:new Date()
};
deferred.resolve(kpis);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
}]);
})();