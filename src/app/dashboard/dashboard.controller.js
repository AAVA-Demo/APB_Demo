(function(){
'use strict';
angular.module('creditCardApp').controller('DashboardController',['$scope','$interval','KPIService',function($scope,$interval,KPIService){
var vm=this;
vm.kpiData=null;
vm.loading=true;
vm.error=null;
function loadKPIs(){
vm.loading=true;
KPIService.calculateKPIs().then(function(data){
vm.kpiData=data;
$scope.kpiData=data;
vm.loading=false;
},function(error){
vm.error='Failed to load KPI data';
vm.loading=false;
});
}
loadKPIs();
var refreshInterval=$interval(loadKPIs,60000);
$scope.$on('$destroy',function(){
if(refreshInterval){
$interval.cancel(refreshInterval);
}
});
}]);
})();