(function(){
'use strict';
angular.module('dashboard')
.controller('DashboardController',['$scope','KPIService','PollingService','AuthFactory','NotificationService',function($scope,KPIService,PollingService,AuthFactory,NotificationService){
var vm=this;
vm.kpis={};
vm.loading=true;
vm.error=null;
function loadKPIs(){
vm.loading=true;
vm.error=null;
KPIService.getKPIs().then(function(kpis){
vm.kpis=kpis;
vm.loading=false;
},function(error){
vm.error='Failed to load dashboard KPIs';
vm.loading=false;
NotificationService.showError(vm.error);
});
}
AuthFactory.validateSession().then(function(){
loadKPIs();
PollingService.startPolling(60000,loadKPIs);
},function(){
vm.error='Session validation failed';
vm.loading=false;
});
$scope.$on('$destroy',function(){
PollingService.stopPolling();
});
}]);
})();