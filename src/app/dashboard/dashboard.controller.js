(function(){
'use strict';
angular.module('dashboardModule').controller('DashboardController',['$scope','$interval','KpiMonitoringService',function($scope,$interval,KpiMonitoringService){
const vm=this;
vm.kpis={};
vm.loading=true;
vm.error=null;
vm.loadKPIs=function(){
vm.loading=true;
KpiMonitoringService.fetchKPIs().then(function(data){
vm.kpis=data;
vm.loading=false;
},function(err){
vm.error='Failed to load KPIs';
vm.loading=false;
});
};
vm.loadKPIs();
const refreshInterval=$interval(function(){
vm.loadKPIs();
},60000);
$scope.$on('$destroy',function(){
$interval.cancel(refreshInterval);
});
}]);
})();