(function(){
'use strict';
angular.module('dashboardKpiModule').controller('DashboardKpiController',['$scope','$interval','KpiAggregationService',function($scope,$interval,KpiAggregationService){
const vm=this;
vm.kpis={};
vm.loading=true;
vm.fetchKPIs=function(){
vm.loading=true;
KpiAggregationService.fetchAllKPIs().then(function(data){
vm.kpis=data;
vm.loading=false;
$scope.$apply();
}).catch(function(error){
console.error('Error fetching KPIs:',error);
vm.loading=false;
});
};
vm.fetchKPIs();
const refreshInterval=$interval(vm.fetchKPIs,60000);
$scope.$on('$destroy',function(){
$interval.cancel(refreshInterval);
});
}]);
})();