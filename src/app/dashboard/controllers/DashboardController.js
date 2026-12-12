(function(){
'use strict';
angular.module('dashboard.module').controller('DashboardController',['$scope','KpiAggregationService','CreditCardService','AuthService','$q',function($scope,KpiAggregationService,CreditCardService,AuthService,$q){
var vm=this;
vm.kpis={};
vm.cards=[];
vm.loading=true;
vm.error=null;
vm.init=function(){
AuthService.validateSession().then(function(){
return $q.all([KpiAggregationService.getKpis(),CreditCardService.getAllCards()]);
}).then(function(results){
vm.kpis=results[0];
vm.cards=results[1];
vm.loading=false;
$scope.$apply();
}).catch(function(err){
vm.error='Failed to load dashboard data';
vm.loading=false;
$scope.$apply();
});
};
vm.init();
}]);
})();