(function(){
'use strict';
angular.module('ccDashboard.module').controller('CCDashboardController',['DashboardService','CreditCardFactory','AuthService','$interval','$scope',function(DashboardService,CreditCardFactory,AuthService,$interval,$scope){
const vm=this;
vm.kpis=null;
vm.isLoading=true;
vm.errorMessage=null;
function loadDashboard(){
vm.isLoading=true;
AuthService.validateSession().then(function(){
CreditCardFactory.getAllCards().then(function(cardData){
vm.kpis=DashboardService.calculateKPIs(cardData);
vm.isLoading=false;
},function(error){
vm.errorMessage='Failed to load card data';
vm.isLoading=false;
});
},function(error){
vm.errorMessage='Session validation failed';
vm.isLoading=false;
});
}
loadDashboard();
const refreshInterval=$interval(loadDashboard,30000);
$scope.$on('$destroy',function(){
if(refreshInterval){
$interval.cancel(refreshInterval);
}
});
}]);
})();