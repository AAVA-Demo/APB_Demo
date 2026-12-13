(function(){
'use strict';
angular.module('creditCardApp.dashboard').controller('DashboardController',DashboardController);
DashboardController.$inject=['DashboardService','$scope','$q'];
function DashboardController(DashboardService,$scope,$q){
var vm=this;
vm.dashboardData=null;
vm.loading=true;
vm.error=null;
init();
function init(){
DashboardService.loadDashboardData().then(function(data){
vm.dashboardData=data;
$scope.dashboardData=data;
vm.loading=false;
}).catch(function(error){
vm.error='Failed to load dashboard data';
vm.loading=false;
});
}
}
})();