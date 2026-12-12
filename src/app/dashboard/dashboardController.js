(function(){
'use strict';
angular.module('creditCardApp').controller('dashboardController',['creditCardService','kpiCalculatorFactory','$scope',function(creditCardService,kpiCalculatorFactory,$scope){
const vm=this;
vm.cards=[];
vm.kpis={};
vm.loading=true;
vm.error=null;
function init(){
creditCardService.getCreditCards().then(function(cards){
vm.cards=cards;
vm.kpis=kpiCalculatorFactory.calculateKPIs(cards);
vm.loading=false;
}).catch(function(error){
vm.error='Failed to load dashboard data.';
vm.loading=false;
});
}
init();
}]);
})();