(function(){
'use strict';
angular.module('dashboard.overview',[]).controller('DashboardOverviewController',['KPIAggregationService','CreditCardDataService','TransactionDataService','$scope','$interval',function(KPIAggregationService,CreditCardDataService,TransactionDataService,$scope,$interval){
var vm=this;
vm.kpis={};
vm.loading=true;
vm.error=null;
function loadKPIs(){
vm.loading=true;
KPIAggregationService.aggregateKPIs()
.then(function(kpis){
vm.kpis=kpis;
vm.loading=false;
},function(error){
vm.error='Failed to load KPIs';
vm.loading=false;
});
}
loadKPIs();
var refreshInterval=$interval(loadKPIs,30000);
$scope.$on('$destroy',function(){
$interval.cancel(refreshInterval);
});
}]);
})();