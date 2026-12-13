(function(){
'use strict';
angular.module('creditCardApp').controller('DashboardController',['KpiAggregationService','$scope','$interval',function(KpiAggregationService,$scope,$interval){
var vm=this;
vm.kpiData=null;
vm.loading=true;
vm.error=null;
function loadKpiData(){
vm.loading=true;
KpiAggregationService.getKpiData().then(function(data){
vm.kpiData=data;
vm.loading=false;
vm.error=null;
},function(error){
vm.error='Failed to load dashboard data. Please try again.';
vm.loading=false;
});
}
loadKpiData();
var refreshInterval=$interval(function(){loadKpiData();},60000);
$scope.$on('$destroy',function(){if(refreshInterval){$interval.cancel(refreshInterval);}});
}]);
})();