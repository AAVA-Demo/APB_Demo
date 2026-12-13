(function(){
'use strict';
angular.module('cardManagementModule').controller('CardManagementController',['$scope','CardManagementService','UserProfileService','CardComparisonService','$stateParams','$q',function($scope,CardManagementService,UserProfileService,CardComparisonService,$stateParams,$q){
var vm=this;
vm.cards=[];
vm.selectedCard=null;
vm.monthlyTrends=null;
vm.comparisonMetrics=null;
vm.loading=true;
vm.error=null;
vm.showComparison=false;
function loadCards(){
vm.loading=true;
UserProfileService.getUserCards().then(function(cardIds){
return CardManagementService.getAllCards('user123');
}).then(function(cards){
vm.cards=cards;
vm.loading=false;
if($stateParams.cardId){
loadCardDetail($stateParams.cardId);
}
},function(error){
vm.error='Failed to load credit cards';
vm.loading=false;
});
}
function loadCardDetail(cardId){
vm.selectedCard=vm.cards.find(function(c){return c.cardId===cardId;});
if(vm.selectedCard){
CardManagementService.getMonthlyTrends(cardId).then(function(trends){
vm.monthlyTrends=trends;
});
}
}
vm.viewCardDetails=function(cardId){
loadCardDetail(cardId);
};
vm.toggleComparison=function(){
vm.showComparison=!vm.showComparison;
if(vm.showComparison){
vm.comparisonMetrics=CardComparisonService.calculateMetrics(vm.cards);
}
};
vm.formatCurrency=function(value){
return'$'+value.toFixed(2).replace(/\d(?=(\d{3})+\.)/g,'$&,');
};
loadCards();
}]);
})();