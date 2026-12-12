(function(){
'use strict';
angular.module('dashboardModule').controller('DashboardController',['$scope','DashboardService','DashboardRefreshFactory',function($scope,DashboardService,DashboardRefreshFactory){
const vm=this;
vm.kpiData=null;
vm.loading=true;
vm.error=null;
let refreshPromise=null;
vm.init=function(){
DashboardService.getKPIData().then(function(data){
vm.kpiData=data;
vm.loading=false;
refreshPromise=DashboardRefreshFactory.startRefresh(function(data){
vm.kpiData=data;
},10000);
}).catch(function(error){
vm.error='Failed to load dashboard data. Please try again.';
vm.loading=false;
});
};
$scope.$on('$destroy',function(){
DashboardRefreshFactory.stopRefresh(refreshPromise);
});
vm.init();
}]);
})();