(function(){
'use strict';
angular.module('creditCardApp').controller('dashboardController',['$scope','authService','kpiAggregationService','creditCardApiFactory',function($scope,authService,kpiAggregationService,creditCardApiFactory){
const vm=this;
vm.loading=true;
vm.error=null;
vm.kpis={};
vm.init=function(){
authService.validateSession().then(function(session){
if(session.valid){
return creditCardApiFactory.getUserCards();
}else{
throw new Error('Session validation failed');
}
}).then(function(cards){
vm.kpis=kpiAggregationService.calculateKPIs(cards);
vm.loading=false;
$scope.$apply();
}).catch(function(err){
vm.error='Failed to load dashboard data. Please try again.';
vm.loading=false;
$scope.$apply();
});
};
vm.init();
}]);
})();