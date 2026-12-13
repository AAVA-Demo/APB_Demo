(function(){
'use strict';
angular.module('creditCardDashboard').controller('DashboardController',['DashboardService','$scope',function(DashboardService,$scope){
var vm=this;
vm.kpis=null;
vm.loading=true;
vm.error=null;
vm.refresh=refresh;
init();
function init(){
loadKPIs();
}
function loadKPIs(){
vm.loading=true;
vm.error=null;
DashboardService.loadKPIs().then(function(data){
vm.kpis=data;
$scope.kpis=data;
vm.loading=false;
},function(error){
vm.error='Failed to load dashboard KPIs. Please try again.';
vm.loading=false;
console.error('Dashboard load error:',error);
});
}
function refresh(){
loadKPIs();
}
}]);
})();