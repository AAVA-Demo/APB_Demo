(function(){
'use strict';
angular.module('dashboard').controller('DashboardController',['$scope','$interval','DashboardService',function($scope,$interval,DashboardService){
const vm=this;
vm.kpis=null;
vm.loading=true;
vm.error=null;
function loadKPIs(){
vm.loading=true;
DashboardService.loadKPIs().then(function(kpis){
vm.kpis=kpis;
vm.loading=false;
}).catch(function(error){
vm.error='Failed to load dashboard KPIs';
vm.loading=false;
});
}
loadKPIs();
const refreshInterval=$interval(loadKPIs,30000);
$scope.$on('$destroy',function(){
if(refreshInterval){
$interval.cancel(refreshInterval);
}
});
}]);
})();