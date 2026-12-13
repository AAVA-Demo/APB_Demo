(function(){
'use strict';
angular.module('creditCardDashboardModule').controller('DashboardController',DashboardController);
DashboardController.$inject=['DashboardApiService','$scope','$interval'];
function DashboardController(DashboardApiService,$scope,$interval){
var vm=this;
vm.kpis={};
vm.cards=[];
vm.loading=true;
vm.error=null;
vm.loadDashboard=function(){
vm.loading=true;
DashboardApiService.getKPIs().then(function(data){
vm.kpis=data;
vm.loading=false;
},function(error){
vm.error='Failed to load KPIs. Please try again.';
vm.loading=false;
});
DashboardApiService.getCards().then(function(data){
vm.cards=data;
});
};
vm.loadDashboard();
var refreshInterval=$interval(function(){
DashboardApiService.getKPIs().then(function(data){
vm.kpis=data;
});
},60000);
$scope.$on('$destroy',function(){
$interval.cancel(refreshInterval);
});
}
})();