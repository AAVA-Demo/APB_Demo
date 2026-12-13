(function(){
'use strict';
angular.module('creditCardDashboard').controller('DashboardController',['CreditCardDataService','RealtimeRefreshService','$scope',function(CreditCardDataService,RealtimeRefreshService,$scope){
var vm=this;
vm.kpis={};
vm.cards=[];
vm.loading=true;
vm.error=null;
function loadDashboard(){
CreditCardDataService.fetchAllCardsAndComputeKpis().then(function(data){
vm.kpis=data.kpis;
vm.cards=data.cards;
vm.loading=false;
},function(error){
vm.error='Failed to load dashboard data';
vm.loading=false;
});
}
loadDashboard();
RealtimeRefreshService.startPolling(function(data){
vm.kpis=data.kpis;
vm.cards=data.cards;
$scope.$apply();
},30000);
$scope.$on('$destroy',function(){
RealtimeRefreshService.stopPolling();
});
}]);
})();