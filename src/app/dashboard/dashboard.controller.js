(function(){
'use strict';
angular.module('creditCardApp').controller('DashboardOverviewController',['$scope','$interval','KPIAggregationService',function($scope,$interval,KPIAggregationService){
const vm=this;
vm.kpiData=null;
vm.loading=true;
vm.error=null;
vm.loadKPIs=function(){
vm.loading=true;
KPIAggregationService.getKPIs().then(function(data){
vm.kpiData=data;
vm.loading=false;
}).catch(function(error){
vm.error='Failed to load dashboard data. Please try again.';
vm.loading=false;
});
};
vm.refreshDashboard=function(){
KPIAggregationService.refreshKPIs().then(function(data){
vm.kpiData=data;
}).catch(function(error){
vm.error='Failed to refresh dashboard.';
});
};
vm.loadKPIs();
const refreshInterval=$interval(function(){
KPIAggregationService.refreshKPIs().then(function(data){
vm.kpiData=data;
});
},300000);
$scope.$on('$destroy',function(){
$interval.cancel(refreshInterval);
});
}]);
})();