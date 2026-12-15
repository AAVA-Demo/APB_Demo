(function(){
'use strict';
angular.module('app.dashboard').controller('DashboardController',['KPIService','CreditCardDataService','$scope','$interval',function(KPIService,CreditCardDataService,$scope,$interval){
var vm=this;
vm.kpis={};
vm.cards=[];
vm.loading=true;
vm.error=null;
function loadDashboard(){
vm.loading=true;
vm.error=null;
CreditCardDataService.getAllCards().then(function(cards){
vm.cards=cards;
vm.kpis=KPIService.calculateKPIs(cards);
vm.loading=false;
},function(error){
vm.error='Failed to load dashboard data. Please try again.';
vm.loading=false;
});
}
loadDashboard();
var refreshInterval=$interval(function(){
CreditCardDataService.getAllCards().then(function(cards){
vm.cards=cards;
vm.kpis=KPIService.calculateKPIs(cards);
});
},30000);
$scope.$on('$destroy',function(){
if(refreshInterval){
$interval.cancel(refreshInterval);
}
});
}]);
})();