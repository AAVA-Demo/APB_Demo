(function(){
'use strict';
angular.module('dashboard.module').controller('dashboardController',['kpiAggregationService','$scope','$interval',function(kpiAggregationService,$scope,$interval){
const vm=this;
vm.kpis={};
vm.creditCards=[];
vm.loading=true;
vm.error=null;
function loadDashboard(){
vm.loading=true;
kpiAggregationService.getAggregatedKPIs('user123').then(function(data){
vm.kpis=data.kpis;
vm.creditCards=data.cards;
vm.loading=false;
},function(error){
vm.error='Failed to load dashboard data';
vm.loading=false;
});
}
loadDashboard();
const refreshInterval=$interval(loadDashboard,300000);
$scope.$on('$destroy',function(){
$interval.cancel(refreshInterval);
});
}]);
})();