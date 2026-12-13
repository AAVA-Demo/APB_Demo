(function(){
'use strict';
angular.module('app.dashboard').controller('DashboardController',['CardDataService','KPICalculationService','$scope',function(CardDataService,KPICalculationService,$scope){
var vm=this;
vm.kpis={};
vm.cards=[];
vm.loading=true;
vm.error=null;
vm.init=function(){
vm.loading=true;
CardDataService.getAllCards().then(function(cards){
vm.cards=cards;
vm.kpis=KPICalculationService.calculateKPIs(cards);
vm.loading=false;
},function(error){
vm.error='Failed to load dashboard data';
vm.loading=false;
});
};
vm.init();
}]);
})();