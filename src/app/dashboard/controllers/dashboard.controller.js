(function(){
'use strict';
angular.module('creditCard.dashboard').controller('DashboardController',['CreditCardService','KPIAggregationService','$scope','$interval',function(CreditCardService,KPIAggregationService,$scope,$interval){
const vm=this;
vm.loading=true;
vm.cards=[];
vm.kpis={};
vm.userId='user123';
vm.init=function(){
loadDashboard();
const refreshInterval=$interval(function(){
loadDashboard();
},300000);
$scope.$on('$destroy',function(){
$interval.cancel(refreshInterval);
});
};
function loadDashboard(){
vm.loading=true;
CreditCardService.getAllCards(vm.userId).then(function(cards){
vm.cards=cards;
vm.kpis=KPIAggregationService.calculateKPIs(cards);
vm.loading=false;
},function(error){
console.error('Error loading dashboard:',error);
vm.loading=false;
});
}
vm.init();
}]);
})();