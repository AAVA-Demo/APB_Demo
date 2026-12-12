(function(){
'use strict';
angular.module('app.dashboard').controller('DashboardController',['$scope','DashboardService','KPICalculatorFactory','AuthService',function($scope,DashboardService,KPICalculatorFactory,AuthService){
var vm=this;
vm.kpis={};
vm.loading=true;
vm.error=null;
vm.init=function(){
AuthService.validateSession().then(function(token){
return DashboardService.getCardData('user-123');
}).then(function(cardData){
vm.kpis=KPICalculatorFactory.calculateKPIs(cardData);
vm.loading=false;
$scope.$apply();
}).catch(function(error){
vm.error='Failed to load dashboard data';
vm.loading=false;
$scope.$apply();
});
};
vm.init();
}]);
})();