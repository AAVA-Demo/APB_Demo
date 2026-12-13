(function(){
'use strict';
angular.module('dashboardModule').controller('DashboardController',['$scope','$interval','CreditCardDataService',function($scope,$interval,CreditCardDataService){
var vm=this;
vm.kpis={};
vm.cards=[];
vm.loading=true;
function loadKPIs(){
CreditCardDataService.getKPIs().then(function(data){
vm.kpis=data;
vm.loading=false;
},function(error){
console.error('Error loading KPIs:',error);
vm.loading=false;
});
}
function loadCards(){
CreditCardDataService.getAllCards().then(function(data){
vm.cards=data;
},function(error){
console.error('Error loading cards:',error);
});
}
loadKPIs();
loadCards();
var refreshInterval=$interval(function(){
loadKPIs();
},30000);
$scope.$on('$destroy',function(){
if(refreshInterval){
$interval.cancel(refreshInterval);
}
});
}]);
})();