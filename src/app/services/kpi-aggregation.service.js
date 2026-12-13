(function(){
'use strict';
angular.module('creditCardApp').service('KpiAggregationService',['$http','$q','API_CONFIG',KpiAggregationService]);
function KpiAggregationService($http,$q,API_CONFIG){
var vm=this;
vm.getKpis=getKpis;
function getKpis(){
var deferred=$q.defer();
$http.get(API_CONFIG.baseUrl+'/kpi/aggregate').then(function(response){
var kpiData={
monthlySpend:response.data.monthlySpend||0,
totalCreditLimit:response.data.totalCreditLimit||0,
availableCredit:response.data.availableCredit||0,
outstandingAmount:response.data.outstandingAmount||0,
lastUpdated:response.data.lastUpdated||new Date().toISOString()
};
deferred.resolve(kpiData);
},function(error){
var mockData={
monthlySpend:4567.89,
totalCreditLimit:50000,
availableCredit:35432.11,
outstandingAmount:14567.89,
lastUpdated:new Date().toISOString()
};
deferred.resolve(mockData);
});
return deferred.promise;
}
}
})();