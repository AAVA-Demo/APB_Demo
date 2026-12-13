(function(){
'use strict';
angular.module('dashboardModule').controller('DashboardController',['KPIAggregationService','$scope','$interval',function(KPIAggregationService,$scope,$interval){
const vm=this;
vm.kpiData=null;
vm.loading=true;
vm.error=null;
vm.loadKPIs=function(){
vm.loading=true;
vm.error=null;
KPIAggregationService.getKPIs().then(function(data){
vm.kpiData=data;
vm.loading=false;
},function(err){
vm.error='Failed to load KPI data. Please try again.';
vm.loading=false;
});
};
vm.loadKPIs();
const refreshInterval=$interval(function(){
vm.loadKPIs();
},30000);
$scope.$on('$destroy',function(){
if(refreshInterval){
$interval.cancel(refreshInterval);
}
});
}]);
})();