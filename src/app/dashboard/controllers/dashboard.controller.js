(function(){
'use strict';
angular.module('dashboardModule').controller('DashboardController',['AuthService','KPIService','$scope','$interval',function(AuthService,KPIService,$scope,$interval){
var vm=this;
vm.kpis={};
vm.loading=true;
vm.error=null;
var userId='user123';
var refreshInterval;
function init(){
AuthService.validateSession().then(function(){
loadKPIs();
refreshInterval=$interval(loadKPIs,60000);
},function(error){
vm.error='Authentication failed. Please log in.';
vm.loading=false;
});
}
function loadKPIs(){
KPIService.getKPIs(userId).then(function(kpis){
vm.kpis=kpis;
vm.loading=false;
},function(error){
vm.error='Failed to load KPIs. Please try again.';
vm.loading=false;
});
}
$scope.$on('$destroy',function(){
if(refreshInterval){
$interval.cancel(refreshInterval);
}
});
init();
}]);
})();