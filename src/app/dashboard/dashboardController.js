(function(){
'use strict';
angular.module('creditCardApp').controller('DashboardController',['$scope','$interval','KpiAggregationService',function($scope,$interval,KpiAggregationService){
var vm=this;
vm.kpis={};
vm.loading=true;
vm.error=null;
vm.loadKPIs=function(){
vm.loading=true;
vm.error=null;
KpiAggregationService.getKPIs().then(function(data){
vm.kpis=data;
vm.loading=false;
},function(error){
vm.error='Failed to load KPIs. Please try again.';
vm.loading=false;
});
};
vm.loadKPIs();
var refreshInterval=$interval(function(){
vm.loadKPIs();
},30000);
$scope.$on('$destroy',function(){
if(refreshInterval){
$interval.cancel(refreshInterval);
}
});
}]);
})();