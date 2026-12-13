(function(){
'use strict';
angular.module('kpiDashboardModule').controller('KPIDashboardController',['KPIService','$scope','$interval',function(KPIService,$scope,$interval){
var vm=this;
vm.kpis={};
vm.loading=true;
vm.error=null;
function loadKPIs(){
KPIService.getKPIs().then(function(data){
vm.kpis=data;
vm.loading=false;
$scope.$apply();
}).catch(function(error){
vm.error='Failed to load KPI data';
vm.loading=false;
$scope.$apply();
});
}
loadKPIs();
var refreshInterval=$interval(function(){
KPIService.getKPIs().then(function(data){
vm.kpis=data;
});
},60000);
$scope.$on('$destroy',function(){
$interval.cancel(refreshInterval);
});
}]);
})();