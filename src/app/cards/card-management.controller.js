(function(){
'use strict';
angular.module('cardManagementModule').controller('CardManagementController',['$scope','CardManagementService','CardAggregationService',function($scope,CardManagementService,CardAggregationService){
const vm=this;
vm.cards=[];
vm.selectedCard=null;
vm.portfolio={};
vm.loading=true;
vm.error=null;
vm.loadCards=function(){
vm.loading=true;
CardManagementService.getUserCards().then(function(data){
vm.cards=data;
vm.portfolio=CardAggregationService.aggregatePortfolio(data);
vm.loading=false;
},function(err){
vm.error='Failed to load cards';
vm.loading=false;
});
};
vm.selectCard=function(card){
vm.selectedCard=card;
};
vm.loadCards();
}]);
})();