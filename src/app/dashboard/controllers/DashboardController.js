(function(){
'use strict';
angular.module('dashboard').controller('DashboardController',['$scope','$timeout','AuthService','CreditCardService','KPICalculator',function($scope,$timeout,AuthService,CreditCardService,KPICalculator){
var vm=this;
vm.kpis=null;
vm.isLoading=true;
vm.error=null;
function init(){
AuthService.validateSession().then(function(){
return CreditCardService.getAllCards();
}).then(function(cards){
vm.kpis=KPICalculator.computeKPIs(cards);
vm.isLoading=false;
}).catch(function(err){
vm.error='Failed to load dashboard data. Please try again.';
vm.isLoading=false;
});
}
init();
}]);
})();