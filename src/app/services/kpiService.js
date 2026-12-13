(function(){
'use strict';
angular.module('creditCardApp').service('kpiService',['$http','$q',KpiService]);
function KpiService($http,$q){
var self=this;
self.getAggregatedMetrics=function(){
var deferred=$q.defer();
$http({method:'GET',url:'/api/kpi/aggregated'}).then(function(response){
deferred.resolve(response.data);
}).catch(function(err){
if(err.status===-1){
var mockKPI={totalMonthlySpend:14200,totalCreditLimit:100000,totalAvailableCredit:75000,totalOutstandingAmount:25000};
deferred.resolve(mockKPI);
}else{
deferred.reject(err);
}
});
return deferred.promise;
};
}
})();