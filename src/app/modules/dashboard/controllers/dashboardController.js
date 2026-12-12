(function(){
'use strict';
angular.module('dashboardModule')
.controller('DashboardController',['KPIService','CardDataService','DataRefreshService','AuthService','$scope',function(KPIService,CardDataService,DataRefreshService,AuthService,$scope){
const vm=this;
vm.kpis={};
vm.loading=true;
vm.error=null;
function init(){
AuthService.validateSession().then(function(session){
vm.userId=session.userId;
loadDashboardData();
DataRefreshService.startPolling(vm.userId,updateKPIs);
}).catch(function(err){
vm.error='Authentication failed. Please login.';
vm.loading=false;
});
}
function loadDashboardData(){
vm.loading=true;
CardDataService.getCardSummary(vm.userId).then(function(cardSummaries){
vm.kpis=KPIService.calculateKPIs(cardSummaries);
vm.loading=false;
}).catch(function(err){
vm.error='Failed to load dashboard data.';
vm.loading=false;
});
}
function updateKPIs(kpis){
$scope.$apply(function(){
vm.kpis=kpis;
});
}
$scope.$on('$destroy',function(){
DataRefreshService.stopPolling();
});
init();
}]);
})();