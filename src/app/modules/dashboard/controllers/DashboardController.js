(function(){
'use strict';
angular.module('dashboard').controller('DashboardController',['$scope','$interval','KpiAggregationService',function($scope,$interval,KpiAggregationService){
var vm=this;
vm.kpiData={};
vm.loading=true;
vm.error=null;
vm.loadKpiData=function(){
vm.loading=true;
vm.error=null;
KpiAggregationService.getKpiData().then(function(data){
vm.kpiData=data;
vm.loading=false;
},function(error){
vm.error='Failed to load dashboard data. Please try again.';
vm.loading=false;
});
};
vm.loadKpiData();
var refreshInterval=$interval(function(){
vm.loadKpiData();
},300000);
$scope.$on('$destroy',function(){
if(refreshInterval){
$interval.cancel(refreshInterval);
}
});
}]);
})();