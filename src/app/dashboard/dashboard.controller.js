(function(){
'use strict';
angular.module('dashboardModule').controller('DashboardController',['$scope','$interval','DashboardService',function($scope,$interval,DashboardService){
var vm=this;
vm.kpis={};
vm.loading=false;
vm.error=null;
var userId='user123';
var refreshInterval;
vm.loadDashboard=function(){
vm.loading=true;
vm.error=null;
DashboardService.getDashboardKPIs(userId).then(function(kpis){
vm.kpis=kpis;
vm.loading=false;
}).catch(function(error){
vm.error='Failed to load dashboard data';
vm.loading=false;
});
};
vm.refreshDashboard=function(){
vm.loadDashboard();
};
vm.loadDashboard();
refreshInterval=$interval(function(){
vm.loadDashboard();
},600000);
$scope.$on('$destroy',function(){
if(refreshInterval){$interval.cancel(refreshInterval)}
});
}]);
})();