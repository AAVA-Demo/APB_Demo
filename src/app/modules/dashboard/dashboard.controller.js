(function(){
'use strict';
angular.module('app.dashboard').controller('DashboardController',['$scope','AuthService','CreditCardDataFactory','KPICalculationService',function($scope,AuthService,CreditCardDataFactory,KPICalculationService){
const vm=this;
vm.loading=true;
vm.error=null;
vm.kpis={};
vm.cards=[];
function init(){
AuthService.verifyAuth().then(function(){
return CreditCardDataFactory.getAllCards();
}).then(function(cards){
vm.cards=cards;
vm.kpis=KPICalculationService.calculateKPIs(cards);
vm.loading=false;
}).catch(function(err){
vm.error='Failed to load dashboard data. Please try again.';
vm.loading=false;
});
}
init();
}]);
})();