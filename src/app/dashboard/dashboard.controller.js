(function(){
'use strict';
angular.module('creditCardApp').controller('DashboardController',['$scope','$interval','CreditCardService','AuthenticationService','KPICalculator',function($scope,$interval,CreditCardService,AuthenticationService,KPICalculator){
var vm=this;
vm.kpiData={};
vm.cards=[];
vm.loading=true;
vm.error=null;
function init(){
AuthenticationService.validateSession().then(function(){
loadDashboard();
var refreshInterval=$interval(function(){
loadDashboard();
},60000);
$scope.$on('$destroy',function(){
$interval.cancel(refreshInterval);
});
},function(error){
vm.error='Authentication failed';
vm.loading=false;
});
}
function loadDashboard(){
CreditCardService.getAllCards().then(function(cards){
vm.cards=cards;
vm.kpiData=KPICalculator.calculateKPIs(cards);
vm.loading=false;
},function(error){
vm.error='Failed to load dashboard';
vm.loading=false;
});
}
init();
}]);
})();