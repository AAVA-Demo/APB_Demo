(function(){
'use strict';
angular.module('dashboardModule').controller('DashboardController',['$scope','$interval','AuthService','DataAggregationService','DashboardService','KpiCalculatorFactory',function($scope,$interval,AuthService,DataAggregationService,DashboardService,KpiCalculatorFactory){
var vm=this;
vm.loading=true;
vm.error=null;
vm.dashboardKpi={};
vm.refresh=function(){
vm.loading=true;
vm.error=null;
AuthService.validateSession().then(function(){
return DataAggregationService.fetchDashboardKpis();
}).then(function(kpis){
vm.dashboardKpi=kpis;
vm.loading=false;
},function(err){
vm.error='Failed to load dashboard data. Please try again.';
vm.loading=false;
});
};
vm.refresh();
var refreshInterval=$interval(function(){
DataAggregationService.fetchDashboardKpis().then(function(kpis){
vm.dashboardKpi=kpis;
});
},30000);
$scope.$on('$destroy',function(){
if(refreshInterval){
$interval.cancel(refreshInterval);
}
});
}]);
})();