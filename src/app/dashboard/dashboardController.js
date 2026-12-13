(function(){
'use strict';
angular.module('creditCardApp').controller('DashboardController',['kpiCalculatorService','dataRefreshService','$scope',function(kpiCalculatorService,dataRefreshService,$scope){
var vm=this;
vm.kpis={};
vm.isLoading=true;
function loadKPIs(){
vm.isLoading=true;
kpiCalculatorService.calculateKPIs().then(function(data){
vm.kpis=data;
vm.isLoading=false;
}).catch(function(error){
vm.isLoading=false;
console.error('Error loading KPIs:',error);
});
}
loadKPIs();
dataRefreshService.startAutoRefresh(function(data){
vm.kpis=data;
});
$scope.$on('$destroy',function(){
dataRefreshService.stopAutoRefresh();
});
}]);
})();