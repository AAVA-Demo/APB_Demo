(function(){
'use strict';
angular.module('creditCardDashboard').controller('DashboardController',['$scope','CreditCardDataService','KpiCalculationService',function($scope,CreditCardDataService,KpiCalculationService){
const vm=this;
vm.kpis={};
vm.loading=true;
vm.error=null;
function init(){
CreditCardDataService.getAllCards().then(function(cards){
vm.kpis=KpiCalculationService.calculateKPIs(cards);
vm.loading=false;
}).catch(function(error){
vm.error='Failed to load dashboard data. Please try again.';
vm.loading=false;
console.error('Dashboard error:',error);
});
}
init();
}]);
})();