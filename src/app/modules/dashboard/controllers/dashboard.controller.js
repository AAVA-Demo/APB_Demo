(function(){
'use strict';
angular.module('creditCardDashboard').controller('DashboardController',['$scope','KPIService','AuthFactory',function($scope,KPIService,AuthFactory){
var vm=this;
vm.kpis={};
vm.loading=true;
vm.error=null;
vm.refreshData=refreshData;
function init(){
if(!AuthFactory.isAuthenticated()){
AuthFactory.authenticate();
}
loadKPIs();
}
function loadKPIs(){
vm.loading=true;
vm.error=null;
KPIService.getKPIs().then(function(data){
vm.kpis=data;
$scope.kpis=data;
vm.loading=false;
},function(error){
vm.error='Failed to load dashboard data. Please try again.';
vm.loading=false;
console.error('KPI load error:',error);
});
}
function refreshData(){
loadKPIs();
}
init();
}]);
})();