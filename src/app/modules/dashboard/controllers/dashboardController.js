(function(){
'use strict';
angular.module('creditCardDashboardModule').controller('DashboardController',['$scope','$interval','KPIAggregationService',function($scope,$interval,KPIAggregationService){
var vm=this;
vm.kpiData=null;
vm.loading=true;
vm.error=null;
function loadKPIs(){
vm.loading=true;
KPIAggregationService.getKPISummary().then(function(data){
vm.kpiData=data;
$scope.kpiData=data;
vm.loading=false;
},function(error){
vm.error='Failed to load KPI data';
vm.loading=false;
});
}
loadKPIs();
var refreshInterval=$interval(loadKPIs,30000);
$scope.$on('$destroy',function(){$interval.cancel(refreshInterval);});
}]);
angular.module('creditCardDashboardModule',[]);
})();