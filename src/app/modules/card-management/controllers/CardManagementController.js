(function(){
'use strict';
angular.module('cardManagementModule').controller('CardManagementController',['$scope','CardManagementService','CardAggregationService',function($scope,CardManagementService,CardAggregationService){
const vm=this;
vm.cards=[];
vm.selectedCard=null;
vm.portfolio={};
vm.loading=true;
vm.init=function(){
CardManagementService.getUserCards().then(function(data){
vm.cards=data.cards;
vm.portfolio=CardAggregationService.calculatePortfolio(data.cards);
vm.loading=false;
$scope.$apply();
}).catch(function(error){
console.error('Error loading cards:',error);
vm.loading=false;
});
};
vm.selectCard=function(card){
vm.selectedCard=card;
};
vm.init();
}]);
})();