(function(){
'use strict';
angular.module('creditCardApp').controller('DashboardUIController',['DashboardService','$scope','$interval',function(DashboardService,$scope,$interval){
var vm=this;
vm.kpis={};
vm.loading=true;
vm.error=null;
function loadKPIs(){
DashboardService.getKPIs().then(function(data){
vm.kpis=data;
vm.loading=false;
},function(err){
vm.error='Failed to load dashboard data';
vm.loading=false;
});
}
loadKPIs();
var refreshInterval=$interval(function(){
loadKPIs();
},30000);
$scope.$on('$destroy',function(){
if(refreshInterval){
$interval.cancel(refreshInterval);
}
});
}]);
})();