(function(){
'use strict';
angular.module('dashboardModule').controller('DashboardController',['PortfolioService','AuthService','$scope','$interval',function(PortfolioService,AuthService,$scope,$interval){
var vm=this;
vm.kpis={};
vm.cards=[];
vm.loading=true;
vm.error=null;
function loadDashboard(){
AuthService.validateSession().then(function(){
return PortfolioService.getPortfolioKPIs();
}).then(function(data){
vm.kpis=data.kpis;
vm.cards=data.cards;
vm.loading=false;
$scope.$apply();
}).catch(function(error){
vm.error='Failed to load dashboard data';
vm.loading=false;
$scope.$apply();
});
}
loadDashboard();
var refreshInterval=$interval(function(){
PortfolioService.getPortfolioKPIs().then(function(data){
vm.kpis=data.kpis;
vm.cards=data.cards;
});
},30000);
$scope.$on('$destroy',function(){
$interval.cancel(refreshInterval);
});
}]);
})();