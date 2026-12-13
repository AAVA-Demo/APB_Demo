(function(){
'use strict';
angular.module('dashboardModule').controller('DashboardController',['DashboardService','$scope','NotificationService',function(DashboardService,$scope,NotificationService){
var vm=this;
vm.kpis={};
vm.loading=true;
vm.init=function(){
DashboardService.getKPIs().then(function(data){
vm.kpis=data;
vm.loading=false;
$scope.$apply();
}).catch(function(error){
vm.loading=false;
NotificationService.showError('Failed to load dashboard data');
$scope.$apply();
});
};
vm.init();
}]);
})();