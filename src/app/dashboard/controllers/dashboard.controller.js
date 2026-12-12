(function(){
'use strict';
angular.module('creditCardDashboard').controller('DashboardController',DashboardController);
DashboardController.$inject=['CreditCardService','$scope','$interval'];
function DashboardController(CreditCardService,$scope,$interval){
const vm=this;
vm.cards=[];
vm.kpis={};
vm.loading=true;
vm.error=null;
function loadDashboard(){
vm.loading=true;
CreditCardService.getAllCards().then(function(data){
vm.cards=data.cards;
vm.kpis=data.kpis;
vm.loading=false;
}).catch(function(error){
vm.error='Failed to load dashboard data';
vm.loading=false;
});
}
loadDashboard();
const refreshInterval=$interval(loadDashboard,60000);
$scope.$on('$destroy',function(){
if(refreshInterval){
$interval.cancel(refreshInterval);
}
});
}
})();